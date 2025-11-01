use crate::{Comment, CommentResponse};



#[ic_cdk::query]
pub fn comment_list(offset: Option<u64>, limit: Option<u64>) -> Vec<CommentResponse> {
    let offset = offset.unwrap_or(0) as usize;
    let limit = limit.unwrap_or(10) as usize;
    Comment::comment_list(offset, limit)
}


#[ic_cdk::query]
pub fn comments_by_blog_id(blog_id: String, offset: Option<u64>, limit: Option<u64>) -> Vec<CommentResponse> {
    let offset = offset.unwrap_or(0) as usize;
    let limit = limit.unwrap_or(10) as usize;
    Comment::comments_by_blog_id(blog_id, offset, limit)
}

