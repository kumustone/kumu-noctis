use std::collections::HashMap;
use std::sync::Mutex;
use std::fs::File;
use std::io::{self, Read};
use std::thread;
use std::time::Duration;

use once_cell::sync::Lazy;

// **全局变量**
static GLOBAL_CONFIG: Lazy<Mutex<HashMap<String, String>>> = Lazy::new(|| {
    let mut map = HashMap::new();
    map.insert("theme".to_string(), "solarized-dark".to_string());
    Mutex::new(map)
});

// **枚举**
#[derive(Debug)]
enum UserRole {
    Admin,
    Guest,
    Member,
}

// **Trait 定义**
trait DisplayInfo {
    fn display(&self) -> String;
}

// **结构体**
#[derive(Debug)]
struct User<T> {
    id: u32,
    name: String,
    role: UserRole,
    data: T,
}

// **实现 Trait**
impl<T: std::fmt::Debug> DisplayInfo for User<T> {
    fn display(&self) -> String {
        format!("User {} (ID: {}) - Role: {:?}", self.name, self.id, self.role)
    }
}

// **结构体方法 (`impl function`)**
impl<T> User<T> {
    fn new(id: u32, name: &str, role: UserRole, data: T) -> Self {
        User {
            id,
            name: name.to_string(),
            role,
            data,
        }
    }

    fn get_role(&self) -> &UserRole {
        &self.role
    }
}

// **模式匹配**
fn check_access(user: &User<i32>) {
    match user.get_role() {
        UserRole::Admin => println!("Admin access granted."),
        UserRole::Guest => println!("Guest access limited."),
        UserRole::Member => println!("Member access allowed."),
    }
}

// **错误处理**
fn read_file_content(path: &str) -> Result<String, io::Error> {
    let mut file = File::open(path)?;
    let mut contents = String::new();
    file.read_to_string(&mut contents)?;
    Ok(contents)
}

// **异步函数**
async fn async_example() -> String {
    thread::sleep(Duration::from_secs(1));
    "Async computation completed!".to_string()
}

fn main() {
    let theme = GLOBAL_CONFIG.lock().unwrap().get("theme").unwrap().clone();
    println!("Current theme: {}", theme);

    // **创建用户实例**
    let user = User::new(1, "Alice", UserRole::Admin, vec![10, 20, 30]);
    println!("{}", user.display());

    // **模式匹配示例**
    check_access(&user);

    // **调用结构体方法**
    println!("User Role: {:?}", user.get_role());

    // **异步执行**
    let async_result = async_example();
    println!("Async result: {:?}", async_result);
}
