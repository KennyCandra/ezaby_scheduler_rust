use std::{fs::{self}};
use serde::{Serialize , Deserialize};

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
    id : u32,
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
        Ok(db) => {
            println!("Database loaded successfully {:#?}", db);
            Ok(db)
        },
        Err(error) => {
            println!("Failed to parse database: {}", error);
            Err(error.to_string())
        }
    }

}

fn save_to_db(data: &Db) -> Result<(), String> {
    let json = serde_json::to_string_pretty(data)
        .map_err(|error| error.to_string())?;

    fs::write("../db.json", json).map_err(|error| error.to_string())
}


fn get_shift(shift: &str) -> Shift {
    match shift {
        "Morning" => Shift::Morning,
        "Evening" => Shift::After,
        "Night" => Shift::Night,
        _ => Shift::Custom,
    }
}

fn get_gender(gender: &str) -> Gender {
    match gender {
        "Male" => Gender::Male,
        "Female" => Gender::Female, 
        _ => Gender::Male,
    }
}

pub fn add_doctor(name: &str , shift: &str , gender: &str , can_cover: &str) -> Result<(), Box<dyn std::error::Error>> {
    
    let mut data =  db().map_err(|e| Box::new(std::io::Error::new(std::io::ErrorKind::Other, e)) as Box<dyn std::error::Error>)?;
    let doctor: Doctor = Doctor {
        name:name.to_string(),
        shift: get_shift(shift),
        gender: get_gender(gender),
        can_cover: vec![get_shift(can_cover)],
        id: data.next_id
    };
    
    data.doctors.push(doctor);
    data.next_id = data.next_id + 1;
    println!("Doctor added successfully");
    println!("{:?}" , data.doctors);

    save_to_db(&data)?;
    Ok(())
}

pub fn delete_doctor(id: u32) -> Result<(), Box<dyn std::error::Error>> {
    let mut data = db().map_err(|e| Box::new(std::io::Error::new(std::io::ErrorKind::Other, e)) as Box<dyn std::error::Error>)?;
    data.doctors.retain(|doctor| doctor.id != id);
    save_to_db(&data)?;
    Ok(())
}
