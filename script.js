let students = JSON.parse(localStorage.getItem("students")) || [];

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const tableContainer = document.querySelector(".table-container");

let editIndex = null;

function displayStudents() {
    table.innerHTML = "";

    students.forEach((student, index) => {
        table.innerHTML += `
        <tr>
            <td>${student.name}</td>
            <td>${student.id}</td>
            <td>${student.email}</td>
            <td>${student.contact}</td>
            <td>${student.class}</td>
            <td>${student.address}</td>
            <td>
                <button onclick="editStudent(${index})">Edit</button>
                <button onclick="deleteStudent(${index})">Delete</button>
            </td>
        </tr>`;
    });

    if (students.length > 5) {
        tableContainer.style.overflowY = "scroll";
    } else {
        tableContainer.style.overflowY = "auto";
    }
}

function validate(name, id, email, contact) {
    const nameRegex = /^[A-Za-z ]+$/;
    const idRegex = /^[0-9]+$/;
    const contactRegex = /^[0-9]{10,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameRegex.test(name)) return alert("Invalid name"), false;
    if (!idRegex.test(id)) return alert("ID must be numeric"), false;
    if (!emailRegex.test(email)) return alert("Invalid email"), false;
    if (!contactRegex.test(contact)) return alert("Contact must be 10+ digits"), false;

    return true;
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const id = document.getElementById("studentId").value.trim();
    const email = document.getElementById("email").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const studentClass = document.getElementById("class").value.trim();
    const address = document.getElementById("address").value.trim();

    if (!name || !id || !email || !contact || !studentClass || !address) {
        alert("All fields are required!");
        return;
    }

    if (!validate(name, id, email, contact)) return;

    const student = { name, id, email, contact, class: studentClass, address };

    if (editIndex === null) {
        students.push(student);
    } else {
        students[editIndex] = student;
        editIndex = null;
    }

    localStorage.setItem("students", JSON.stringify(students));
    form.reset();
    displayStudents();
});

function editStudent(index) {
    const s = students[index];
    document.getElementById("name").value = s.name;
    document.getElementById("studentId").value = s.id;
    document.getElementById("email").value = s.email;
    document.getElementById("contact").value = s.contact;
    document.getElementById("class").value = s.class;
    document.getElementById("address").value = s.address;

    editIndex = index;
}

function deleteStudent(index) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
}

displayStudents();