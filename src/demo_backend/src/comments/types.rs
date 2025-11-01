use std::borrow::Cow;

use candid::{CandidType, Decode, Encode};
use ic_cdk::api::time;
use ic_stable_structures::{Storable, storable::Bound};
use serde::{Deserialize, Serialize};

use crate::{BLOGS_STORE, COMMENTS_STORE, USERS_STORE, utils::generate_uuid_v4};



#[derive(CandidType, Deserialize, Clone)]
pub struct Comment {
    pub id: String,
    pub blog_id: String,
    pub user_id: String,
    pub content: String,
    pub created_at: u64,
    pub updated_at: Option<u64>,
}

#[derive(Serialize, CandidType, Clone)]
pub struct CommentResponse {
    pub id: String,
    pub blog_id: String,
    pub user_name: String,
    pub user_id: String,
    pub content: String,
    pub created_at: u64,
}

#[derive(CandidType, Deserialize, Clone)]
pub struct UpdateComment {
    pub content: Option<String>,
}

impl Storable for Comment {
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

impl Comment {
    pub async fn new(blog_id: String, user_id: String, content: String) -> Self {
        let id = generate_uuid_v4().await.unwrap().to_string();
        Self {
            id,
            blog_id,
            user_id,
            content,
            created_at: time(),
            updated_at: None,
        }
    }

    pub async fn create_comment(blog_id: String, user_id: String, content: String) -> Self {
       let comment = Self::new(blog_id, user_id, content).await;
       COMMENTS_STORE.with(|cs| cs.borrow_mut().insert(comment.id.clone(), comment.clone()));
       comment
    }

    pub fn get_comment_by_id(comment_id: String) -> Option<Self> {
        COMMENTS_STORE.with(|cs| cs.borrow().get(&comment_id).clone())
    }

    pub fn update_comment_by_id(comment_id: String, update: UpdateComment) -> bool {
        let comment = Self::get_comment_by_id(comment_id.clone());
        if let Some(mut comment) = comment {
            if let Some(content) = update.content {
                comment.content = content;
            }
            comment.updated_at = Some(time());
            COMMENTS_STORE.with(|cs| cs.borrow_mut().insert(comment_id.clone(), comment.clone()));
            true
        } else {
            false
        }
    }

    pub fn delete_comment(comment_id: String) -> bool {
        let comment = Self::get_comment_by_id(comment_id.clone());
        if let Some(_) = comment {
            COMMENTS_STORE.with(|cs| cs.borrow_mut().remove(&comment_id));
            true
        } else {
            false
        }
    }

    pub fn comment_list(offset: usize, limit: usize) -> Vec<CommentResponse> {
        COMMENTS_STORE.with(|store| {
            let all_comments: Vec<Self> = store
                .borrow()
                .iter()
                .map(|entry| entry.value().clone())
                .collect();

            let comment_responses: Vec<CommentResponse> = all_comments
                .iter()
                .map(|comment| {
                    let user = USERS_STORE.with(|us| us.borrow().get(&comment.user_id).unwrap().clone());
                    CommentResponse {
                        id: comment.id.clone(),
                        blog_id: comment.blog_id.clone(),
                        user_id: comment.user_id.clone(),
                        user_name: user.name.clone(),
                        content: comment.content.clone(),
                        created_at: comment.created_at,
                    }
                })
                .collect();
            // Handle offset beyond length
            if offset >= comment_responses.len() {
                vec![]
            } else {
                let end = (offset + limit).min(comment_responses.len());
                comment_responses[offset..end].to_vec()
            }
        })
    }

    pub fn comments_by_blog_id(blog_id: String, offset: usize, limit: usize) -> Vec<CommentResponse> {
        COMMENTS_STORE.with(|store| {
            let all_comments: Vec<Self> = store
                .borrow()
                .iter()
                .filter(|entry| entry.value().blog_id == blog_id)
                .map(|entry| entry.value().clone())
                .collect();
            let comment_responses: Vec<CommentResponse> = all_comments
                .iter()
                .map(|comment| {
                    let user = USERS_STORE.with(|us| us.borrow().get(&comment.user_id).unwrap().clone());
                    CommentResponse {
                        id: comment.id.clone(),
                        blog_id: comment.blog_id.clone(),
                        user_id: comment.user_id.clone(),
                        user_name: user.name.clone(),
                        content: comment.content.clone(),
                        created_at: comment.created_at,
                    }
                })
                .collect();
            // Handle offset beyond length
            if offset >= comment_responses.len() {
                vec![]
            } else {
                let end = (offset + limit).min(comment_responses.len());
                comment_responses[offset..end].to_vec()
            }
        })
    }
}