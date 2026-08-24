const { invoke } = window.__TAURI__.core;

let greetInputEl;
let greetMsgEl;

const getDoctorData = () => {
  return {
    name: document.querySelector("#doctor-name").value,
    shift: document.querySelector("#doctor-shift").value,
    gender: document.querySelector("#doctor-gender").value,
    canCover: document.querySelector("#doctor-can-cover").value
  }
}

async function add_doctor() {
  // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
  greetMsgEl.textContent = await invoke("add_new_doctor", {
    ...getDoctorData()
  }).catch((error) => {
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

const renderDoctorTable = (doctors) => {
  const doctorListEl = document.querySelector("#doctor-table-body");
  const doctorsNamesEl = document.querySelector("#doctors_names");
  doctorListEl.replaceChildren();
  doctorsNamesEl.replaceChildren();

  doctors.forEach((doctor) => {
    const doctorNameEl = document.createElement("p");
    doctorNameEl.textContent = doctor.name;
    doctorsNamesEl.appendChild(doctorNameEl);
  });

  if (doctors.length === 0) {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td colspan="5">No doctors found</td>
    `;
    doctorListEl.appendChild(row);
    return;
  }
  doctors.forEach((doctor) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${doctor.name}</td>
      <td>${doctor.shift}</td>
      <td>${doctor.gender}</td>
      <td>${doctor.can_cover}</td>
      <td><button type="button" class="remove-doctor-btn">Remove</button></td>
    `;
    row.querySelector(".remove-doctor-btn").addEventListener("click", async () => {
      await invoke("delete_doctor", { id: doctor.id });
      await retriveDoctorData();
    });
    doctorListEl.appendChild(row);
  });
}

const retriveDoctorData = async () => {
  try {
    const doctors = await invoke("get_all_doctors");
    renderDoctorTable(doctors);
  } catch (error) {
    console.error(error);
    return [];
  }
}

retriveDoctorData();

window.addEventListener("DOMContentLoaded", () => {
  greetInputEl = document.querySelector("#doctor-name");
  greetMsgEl = document.querySelector("#greet-msg");
  document.querySelector("#greet-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const message = add_doctor();
    greetMsgEl.textContent = message;
  });

  retriveDoctorData();
});
