
let students = JSON.parse(localStorage.getItem("students")) || [];
let teachers = JSON.parse(localStorage.getItem("teachers")) || [];
let classes = JSON.parse(localStorage.getItem("classes")) || [];

function showPage(page) {
    ["dashboard", "students", "teachers", "classes"]
        .forEach(id => {
            document.getElementById(id).hidden = id !== page;
        });
}

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
    localStorage.setItem("teachers", JSON.stringify(teachers));
    localStorage.setItem("classes", JSON.stringify(classes));
    updateDashboard();
}

function addStudent() {
    let name = document.getElementById("studentName").value.trim();
    let grade = document.getElementById("studentGrade").value.trim();

    if (!name || !grade) {
        alert("Enter student name and grade");
        return;
    }

    students.push({name, grade});
    document.getElementById("studentName").value = "";
    document.getElementById("studentGrade").value = "";
    saveData();
    displayStudents();
}

function addTeacher() {
    let name = document.getElementById("teacherName").value.trim();
    let subject = document.getElementById("teacherSubject").value.trim();

    if (!name || !subject) {
        alert("Enter teacher name and subject");
        return;
    }

    teachers.push({name, subject});
    document.getElementById("teacherName").value = "";
    document.getElementById("teacherSubject").value = "";
    saveData();
    displayTeachers();
}

function addClass() {
    let name = document.getElementById("className").value.trim();

    if (!name) {
        alert("Enter class name");
        return;
    }

    classes.push(name);
    document.getElementById("className").value = "";
    saveData();
    displayClasses();
}

function displayStudents() {
    document.getElementById("studentList").innerHTML =
        students.map((s, i) =>
            `<li>${escapeHTML(s.name)} - Grade ${escapeHTML(s.grade)}
            <button onclick="deleteStudent(${i})">Delete</button></li>`
        ).join("");
}

function displayTeachers() {
    document.getElementById("teacherList").innerHTML =
        teachers.map((t, i) =>
            `<li>${escapeHTML(t.name)} - ${escapeHTML(t.subject)}
            <button onclick="deleteTeacher(${i})">Delete</button></li>`
        ).join("");
}

function displayClasses() {
    document.getElementById("classList").innerHTML =
        classes.map((c, i) =>
            `<li>${escapeHTML(c)}
            <button onclick="deleteClass(${i})">Delete</button></li>`
        ).join("");
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;",
        '"': "&quot;", "'": "&#39;"
    })[c]);
}

function deleteStudent(i) {
    students.splice(i, 1);
    saveData();
    displayStudents();
}

function deleteTeacher(i) {
    teachers.splice(i, 1);
    saveData();
    displayTeachers();
}

function deleteClass(i) {
    classes.splice(i, 1);
    saveData();
    displayClasses();
}

function updateDashboard() {
    document.getElementById("studentCount").textContent = students.length;
    document.getElementById("teacherCount").textContent = teachers.length;
    document.getElementById("classCount").textContent = classes.length;
}

displayStudents();
displayTeachers();
displayClasses();
updateDashboard();
