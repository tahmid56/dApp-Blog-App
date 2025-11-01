// use argon2::{
//     password_hash::{rand_core::OsRng, PasswordHasher, SaltString, PasswordHash, PasswordVerifier},
//     Argon2,
// };
use candid::CandidType;
use ic_cdk::api::management_canister::main::raw_rand;
use serde::Serialize;
use uuid::Uuid;

#[derive(Serialize, CandidType)]
pub struct ErrorResponse<T> {
    pub message: String,
    pub data: T,
    pub status: u16,
}

impl<T> ErrorResponse<T> {
    pub fn new(message: String, data: T, status: u16) -> Self {
        Self { message, data, status }
    }
}

pub async fn generate_uuid_v4() -> Result<Uuid, String> {
    match raw_rand().await {
        Ok((rand_bytes,)) => {
            let bytes: [u8; 16] = rand_bytes[..16].try_into().map_err(|_| "Invalid length")?;
            Ok(Uuid::from_bytes(bytes))
        }
        Err((code, msg)) => Err(format!("raw_rand failed: {:?} {:?}", code, msg)),
    }
}

// pub fn hash_password(password: &str) -> String {
//     let salt = SaltString::generate(&mut OsRng);
//     let argon2 = Argon2::default();
//     let password_hash = argon2
//         .hash_password(password.as_bytes(), &salt)
//         .unwrap()
//         .to_string();
//     password_hash
// }

// pub fn verify_password(password: &str, hashed_password: &str) -> bool {
//     let parsed_hash = PasswordHash::new(hashed_password).unwrap();
//     let argon2 = Argon2::default();
//     argon2
//         .verify_password(password.as_bytes(), &parsed_hash)
//         .is_ok()
// }
