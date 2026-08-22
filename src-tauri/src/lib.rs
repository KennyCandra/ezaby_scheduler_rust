mod db;

// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
#[tauri::command]
fn add_new_doctor_command(name: &str, shift: &str, gender: &str, can_cover: &str) -> String {
    let result = db::add_doctor(name, shift, gender, can_cover);

    match result {
        Ok(_) => "Doctor added successfully".into(),
        Err(e) => format!("Error adding doctor: {}", e),
    }
}

#[tauri::command]
fn get_all_doctors() -> Result<Vec<db::Doctor>, String> {
    let db = db::db()?;
    println!("Retrieved doctors: {:#?}", db.doctors);
    Ok(db.doctors)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![add_new_doctor_command, get_all_doctors])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
