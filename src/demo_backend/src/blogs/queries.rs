use crate::{blogs::Blog};

#[ic_cdk::query]
pub async fn blog_list(offset: Option<u64>, limit: Option<u64>) -> Vec<Blog> {
    let offset = offset.unwrap_or(0) as usize;
    let limit = limit.unwrap_or(10) as usize;
    Blog::blog_list(offset, limit).await
}

#[ic_cdk::query]
pub fn get_blog_by_id(id: String) -> Option<Blog> {
    Blog::get_blog_by_id(id)
}

#[ic_cdk::query]
pub fn get_blogs_by_author_id(id: String) -> Vec<Blog>{
    Blog::get_blogs_by_author_id(id)
}