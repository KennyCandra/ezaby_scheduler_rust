use std::fs;
use serde::{Serialize, Deserialize};

#[derive(Debug, Deserialize, Serialize)]
pub enum Shift {
    Morning,
    After,
    Night,
    Custom
}

#[derive(Debug, Deserialize, Serialize)]
pub enum Gender {
    Male,
    Female
}

#[derive(Debug, Deserialize, Serialize)]
pub struct Doctor {
    id: u32,
    name: String,
    shift: Shift,
    gender: Gender,
    can_cover: Vec<Shift>
}

#[derive(Debug, Deserialize, Serialize)]
pub struct Db {
    next_id: u32,
    pub doctors: Vec<Doctor>
}

pub fn db() -> Result<Db, String> {
    let db_path = "../db.json";

    let data = fs::read_to_string(db_path).map_err(|error| error.to_string())?;
    let data = serde_json::from_str(&data);
    match data {
        Ok(db) => Ok(db),
        Err(error) => Err(error.to_string())
    }
}

fn save_to_db(data: &Db) -> Result<(), String> {
    let json = serde_json::to_string_pretty(data)
        .map_err(|error| error.to_string())?;

    fs::write("../db.json", json).map_err(|error| error.to_string())
}
