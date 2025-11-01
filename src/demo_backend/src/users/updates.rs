use crate::{users::{RegisterResponse, RegisterUser}, utils::ErrorResponse, LoginResponse, LoginUser};
use crate::users::User;



#[ic_cdk::update]
pub async fn register_user(profile: RegisterUser) -> Result<RegisterResponse, ErrorResponse<String>> {
    let name = profile.name.clone().unwrap_or_default();
    let email = profile.email.clone().unwrap_or_default();
    let password = profile.password.clone().unwrap_or_default();
    if name.is_empty() {
        return Err(ErrorResponse::new("Name is required".to_string(), name, 400));
    }
    if email.is_empty() {
        return Err(ErrorResponse::new("Email is required".to_string(), email, 400));
    }
    if password.is_empty() {
        return Err(ErrorResponse::new("Password is required".to_string(), password, 400));
    }

    match User::create_user(&name, &email, &password).await {
        Ok(user) => Ok(RegisterResponse {
            id: user.id,
            name: user.name,
            email: user.email,
        }),
        Err(e) => Err(ErrorResponse::new("FAILED".to_string(), e, 400)),
    }
} 

#[ic_cdk::update]
pub fn login(profile: LoginUser) -> Result<LoginResponse, ErrorResponse<String>> {
    let email = profile.email.clone().unwrap_or_default();
    let password = profile.password.clone().unwrap_or_default();
    if email.is_empty() {
        return Err(ErrorResponse::new("Email is required".to_string(), email, 400));
    }
    if password.is_empty() {
        return Err(ErrorResponse::new("Password is required".to_string(), password, 400));
    }

    let user = User::get_by_email(&email);
    if user.is_none() {
        return Err(ErrorResponse::new("Invalid email or password".to_string(), email.to_string(), 400));
    }

    let user = user.unwrap();
    if user.password != password {
        return Err(ErrorResponse::new("Invalid email or password".to_string(), email.to_string(), 400));
    }

    Ok(LoginResponse { id: user.id, name: user.name, email: user.email })
}

