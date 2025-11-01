use crate::{BLOGS_STORE, UpdateBlog, blogs::Blog};



#[ic_cdk::update]
pub async fn create_blog(title: String, description: String, author_id: String) -> Blog {

    if Blog::is_duplicate(title.clone()) {
        ic_cdk::trap("Blog title already exists");
    }

    Blog::create_blog(title, description, author_id).await
}

#[ic_cdk::update]
pub fn publish_blog(blog_id: String) -> bool {
    if Blog::get_blog_by_id(blog_id.clone()).is_none() {
        ic_cdk::trap("Blog not found");
    }
    let mut blog = Blog::get_blog_by_id(blog_id.clone()).unwrap();
    blog.publish();
    BLOGS_STORE.with(|store| store.borrow_mut().insert(blog_id, blog));
    true
}

#[ic_cdk::update]
pub fn delete_blog_by_id(blog_id: String) -> bool {
    if Blog::get_blog_by_id(blog_id.clone()).is_none() {
        ic_cdk::trap("Blog not found");
    }
    Blog::delete_blog_by_id(blog_id);
    true
}

#[ic_cdk::update]
pub fn update_blog_by_id(blog_id: String, update_blog: UpdateBlog) -> Blog {
    if Blog::get_blog_by_id(blog_id.clone()).is_none() {
        ic_cdk::trap("Blog not found");
    }
    Blog::update_blog_by_id(blog_id, update_blog)
}