use std::cell::RefCell;
use ic_stable_structures::{
    memory_manager::{MemoryId, MemoryManager, VirtualMemory}, DefaultMemoryImpl, StableBTreeMap
};
mod users;
mod utils;
pub mod blogs;
pub mod comments;
pub use blogs::*;
pub use users::*;
pub use comments::*;
use utils::*;

type Memory = VirtualMemory<DefaultMemoryImpl>;

thread_local! {
    static MEMORY_MANAGER: RefCell<MemoryManager<DefaultMemoryImpl>> = RefCell::new(MemoryManager::init(DefaultMemoryImpl::default()));
    static USERS_STORE: RefCell<StableBTreeMap<String, crate::users::User, Memory>> = 
        RefCell::new(StableBTreeMap::init(MEMORY_MANAGER.with(|m| m.borrow().get(MemoryId::new(0)))));
    static BLOGS_STORE: RefCell<StableBTreeMap<String, crate::blogs::Blog, Memory>> = 
        RefCell::new(StableBTreeMap::init(MEMORY_MANAGER.with(|m| m.borrow().get(MemoryId::new(1)))));
    static COMMENTS_STORE: RefCell<StableBTreeMap<String, crate::comments::Comment, Memory>> = 
        RefCell::new(StableBTreeMap::init(MEMORY_MANAGER.with(|m| m.borrow().get(MemoryId::new(2)))));
}

#[ic_cdk::query]
pub fn hello() -> String {
    "hello".to_string()
}

#[ic_cdk::update]
pub async fn echo(s: String) -> String {
    s
}

ic_cdk::export_candid!();
