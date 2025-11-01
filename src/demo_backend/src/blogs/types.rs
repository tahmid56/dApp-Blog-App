use std::borrow::Cow;

use crate::utils::generate_uuid_v4;
use crate::BLOGS_STORE;
use candid::{CandidType, Decode, Encode};
use ic_cdk::api::time;
use ic_stable_structures::storable::Bound;
use ic_stable_structures::Storable;
use serde::Deserialize;

#[derive(CandidType, Deserialize, Clone)]
pub struct Blog {
    pub id: String,
    pub title: String,
    pub description: String,
    pub published: bool,
    pub author_id: String,
    pub created_at: u64,
    pub updated_at: Option<u64>,
}

#[derive(CandidType, Deserialize, Clone)]
pub struct UpdateBlog {
    pub title: Option<String>,
    pub description: Option<String>,
    pub published: Option<bool>,
}

impl Storable for Blog {
    const BOUND: Bound = Bound::Unbounded;

    fn to_bytes(&self) -> std::borrow::Cow<'_, [u8]> {
        Cow::Owned(Encode!(self).unwrap())
    }

    fn into_bytes(self) -> Vec<u8> {
        Encode!(&self).unwrap()
    }

    fn from_bytes(bytes: std::borrow::Cow<[u8]>) -> Self {
        Decode!(bytes.as_ref(), Self).unwrap()
    }
}

impl Blog {
    async fn new(title: String, description: String, author_id: String) -> Self {
        let id = generate_uuid_v4().await.unwrap().to_string();
        Self {
            id,
            title,
            description,
            published: false,
            author_id,
            created_at: time(),
            updated_at: None,
        }
    }

    pub fn publish(&mut self) {
        self.published = true;
        self.updated_at = Some(time());
    }

    pub async fn create_blog(title: String, description: String, author_id: String) -> Self {
        let blog = Self::new(title, description, author_id).await;
        BLOGS_STORE.with(|store| store.borrow_mut().insert(blog.id.clone(), blog.clone()));
        blog
    }

    pub async fn blog_list(offset: usize, limit: usize) -> Vec<Self> {
        BLOGS_STORE.with(|store| {
            let all_blogs: Vec<Self> = store
                .borrow()
                .iter()
                .map(|entry| entry.value().clone())
                .filter(|entry| entry.published)
                .collect();

            // Handle offset beyond length
            if offset >= all_blogs.len() {
                vec![]
            } else {
                let end = (offset + limit).min(all_blogs.len());
                all_blogs[offset..end].to_vec()
            }
        })
    }

    pub fn is_duplicate(title: String) -> bool {
        BLOGS_STORE.with(|store| {
            store
                .borrow()
                .iter()
                .any(|entry| entry.value().title == title)
        })
    }

    pub fn get_blog_by_id(id: String) -> Option<Self> {
        BLOGS_STORE.with(|store| store.borrow().get(&id).clone())
    }

    pub fn get_blogs_by_author_id(id: String) -> Vec<Self> {
        BLOGS_STORE.with(|bs| {
            bs.borrow()
                .iter()
                .filter(|entry| entry.value().author_id == id)
                .map(|entry| entry.value().clone())
                .collect::<Vec<Self>>()
        })
    }

    pub fn delete_blog_by_id(id: String) {
        BLOGS_STORE.with(|store| store.borrow_mut().remove(&id));
    }

    pub fn update_blog_by_id(id: String, update_blog: UpdateBlog) -> Self {
        let mut blog = Self::get_blog_by_id(id.clone()).unwrap();
        if let Some(title) = update_blog.title {
            blog.title = title;
        }
        if let Some(description) = update_blog.description {
            blog.description = description;
        }
        if let Some(published) = update_blog.published {
            blog.published = published;
        }
        blog.updated_at = Some(time());
        BLOGS_STORE.with(|store| store.borrow_mut().insert(id, blog.clone()));
        blog
    }
}
