use crate::User;



#[ic_cdk::query]
pub fn user_list() -> Vec<User> {
    User::list_users()
}