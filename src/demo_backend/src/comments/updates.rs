use crate::{Comment, UpdateComment};



#[ic_cdk::update]
pub async  fn create_comment(blog_id: String, user_id: String, content: String) -> Comment {
    let comment = Comment::create_comment(blog_id, user_id, content).await;
    comment
}

#[ic_cdk::update]
pub fn delete_comment(comment_id: String) -> bool {
    Comment::delete_comment(comment_id)
}

#[ic_cdk::update]
pub fn update_comment(comment_id: String, content: UpdateComment) -> bool {
    Comment::update_comment_by_id(comment_id, content)
}
