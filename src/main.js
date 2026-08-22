const { invoke } = window.__TAURI__.core;

let greetInputEl;
let greetMsgEl;

const getDoctorData = async () => {
  return {
    name: document.querySelector("#doctor-name").value,
    shift: document.querySelector("#doctor-shift").value,
    gender: document.querySelector("#doctor-gender").value,
    can_cover: document.querySelector("#doctor-can-cover").value
  }
}

async function add_doctor() {
  // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
  greetMsgEl.textContent = await invoke("add_new_doctor", {
    ...await getDoctorData()
  }).then((message) => {
    console.log(message);
    return message;
  }).catch((error) => {
    console.error(error);
    return  "Error adding doctor: " + error;
  });
}

async function get_doctors() {
  // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
  greetMsgEl.textContent = await invoke("get_doctors").then((message) => {
    console.log(message);
    return message;
  }).catch((error) => {
    console.error(error);
    return  "Error getting doctors: " + error;
  });
}

const doctors = await invoke("get_all_doctors").then((doctors) => {
  console.log(doctors);
  return doctors;
}).catch((error) => {
  console.error(error);
  return [];
});

if (doctors.length > 0) {
  const doctorListEl = document.querySelector("#doctor-table-body");
  doctors.forEach((doctor) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${doctor.name}</td>
      <td>${doctor.shift}</td>
      <td>${doctor.gender}</td>
      <td>${doctor.can_cover}</td>
    `;
    doctorListEl.appendChild(row);   
  });
} else {
  const doctorListEl = document.querySelector("#doctor-table-body");
  const row = document.createElement("tr");
  row.innerHTML = `
    <td colspan="5">No doctors found</td>
  `;
  doctorListEl.appendChild(row);
}

window.addEventListener("DOMContentLoaded", () => {
  greetInputEl = document.querySelector("#doctor-name");
  greetMsgEl = document.querySelector("#greet-msg");
  document.querySelector("#greet-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const message = add_doctor();
    greetMsgEl.textContent = message;
  });
});
