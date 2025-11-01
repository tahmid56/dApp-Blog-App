use std::borrow::Cow;

use crate::{utils::generate_uuid_v4, USERS_STORE};
use candid::{CandidType, Decode, Encode};
use ic_stable_structures::storable::{Bound, Storable};
use serde::{Deserialize, Serialize};

#[derive(CandidType, Deserialize, Clone)]
pub struct User {
    pub id: String,
    pub name: String,
    pub email: String,
    pub password: String,
}

#[derive(Deserialize, CandidType)]
pub struct RegisterUser {
    pub name: Option<String>,
    pub email: Option<String>,
    pub password: Option<String>,
}

#[derive(Serialize, CandidType)]
pub struct RegisterResponse {
    pub id: String,
    pub name: String,
    pub email: String,
}

#[derive(Deserialize, CandidType)]
pub struct LoginUser {
    pub email: Option<String>,
    pub password: Option<String>,
}

#[derive(Serialize, CandidType)]
pub struct LoginResponse {
    pub id: String,
    pub name: String,
    pub email: String,
}

impl Storable for User {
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

impl User {
    pub async fn new(name: String, email: String, password: String) -> Result<Self, String> {
        let id = generate_uuid_v4().await?.to_string();
        let user = Self {
            id: id.clone(),
            name,
            email,
            password,
        };

        USERS_STORE.with(|us| {
            us.borrow_mut().insert(id.clone(), user.clone());
        });

        Ok(user)
    }

    pub fn get(&self, id: &str) -> Option<Self> {
        USERS_STORE.with(|us| us.borrow().get(&id.to_owned()))
    }

    pub fn get_by_email(email: &str) -> Option<Self> {
        USERS_STORE.with(|us| {
            us.borrow()
                .iter()
                .find(|entry| entry.value().email == email)
                .map(|entry| entry.value().clone())
        })
    }

    pub async fn create_user(name: &str, email: &str, password: &str) -> Result<Self, String> {
        if USERS_STORE.with(|us| {
            let store = us.borrow();
            store
                .iter()
                .any(|entry| entry.value().email == email && entry.value().name == name)
        }) {
            return Err("Email already registered".to_string());
        }

        Self::new(name.to_string(), email.to_string(), password.to_string()).await
    }

    pub fn list_users() -> Vec<Self> {
        USERS_STORE.with(|us| {
            us.borrow()
                .iter()
                .map(|entry| entry.value().clone())
                .collect()
        })
    }

    pub fn get_user(&self, id: &str) -> Option<Self> {
        self.get(id)
    }
}
