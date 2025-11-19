// ===================== STUDENT REGISTRATION ======================
function registerStudent() {
    const name = document.getElementById("studentName").value.trim();
    const id = document.getElementById("studentId").value.trim();
    const pass = document.getElementById("studentPass").value.trim();
    const faceId = document.getElementById("studentFaceId").value.trim();

    if (!name || !id || !pass || !faceId) {
        alert("Fill all fields!");
        return;
    }

    let students = JSON.parse(localStorage.getItem("students") || "[]");

    // Prevent same name twice
    if (students.some(s => s.name.toLowerCase() === name.toLowerCase())) {
        alert("Student name already exists!");
        return;
    }

    students.push({ name, id, pass, faceId });
    localStorage.setItem("students", JSON.stringify(students));

    alert("Student Registered Successfully!");
    location.href = "login.html";
}


// ===================== ADMIN REGISTRATION ======================
function registerAdmin() {
    const master = document.getElementById("masterPass").value.trim();
    const id = document.getElementById("adminId").value.trim();
    const pass = document.getElementById("adminPass").value.trim();

    if (master !== "admin123") {
        alert("Invalid master password!");
        return;
    }

    let admins = JSON.parse(localStorage.getItem("admins") || "[]");

    admins.push({ id, pass });
    localStorage.setItem("admins", JSON.stringify(admins));

    alert("Admin Registered Successfully!");
    location.href = "login.html";
}


// ===================== LOGIN (FIXED — Uses Name + Password for students) ======================
function login() {
    const role = document.getElementById("role").value;
    const nameOrId = document.getElementById("loginName").value.trim();
    const pass = document.getElementById("loginPass").value.trim();

    if (!nameOrId || !pass) {
        alert("Please fill all fields!");
        return;
    }

    // -------- ADMIN LOGIN --------
    if (role === "admin") {
        let admins = JSON.parse(localStorage.getItem("admins") || "[]");

        const foundAdmin = admins.find(a =>
            a.id.toLowerCase() === nameOrId.toLowerCase() &&
            a.pass === pass
        );

        if (!foundAdmin) {
            alert("Invalid Admin ID or Password!");
            return;
        }

        localStorage.setItem("loggedUser", foundAdmin.id);
        location.href = "admin-dashboard.html";
        return;
    }

    // -------- STUDENT LOGIN --------
    if (role === "student") {
        let students = JSON.parse(localStorage.getItem("students") || "[]");

        const foundStudent = students.find(s =>
            s.name.toLowerCase() === nameOrId.toLowerCase() &&
            s.pass === pass
        );

        if (!foundStudent) {
            alert("Invalid Student Name or Password!");
            return;
        }

        localStorage.setItem("loggedUser", foundStudent.name);
        location.href = "student-dashboard.html";
        return;
    }
}


// ===================== ADMIN FUNCTIONS ======================
function loadStudents() {
    let students = JSON.parse(localStorage.getItem("students") || "[]");

    let html = `
        <table>
            <tr><th>Name</th><th>ID</th><th>Face ID</th><th>Delete</th></tr>
    `;

    students.forEach((s, index) => {
        html += `
            <tr>
                <td>${s.name}</td>
                <td>${s.id}</td>
                <td>${s.faceId}</td>
                <td><button class="delete-btn" onclick="deleteStudent(${index})">Delete</button></td>
            </tr>`;
    });

    html += "</table>";
    document.getElementById("studentTable").innerHTML = html;

    loadAttendanceLogs();
}

function deleteStudent(index) {
    let students = JSON.parse(localStorage.getItem("students") || "[]");
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    loadStudents();
}

function loadAttendanceLogs() {
    let logs = JSON.parse(localStorage.getItem("attendance") || "[]");

    let html = `
    <table>
        <tr><th>Name</th><th>Face ID</th><th>Time</th></tr>
    `;

    logs.forEach(l => {
        html += `<tr>
                    <td>${l.name}</td>
                    <td>${l.face}</td>
                    <td>${l.time}</td>
                </tr>`;
    });

    html += "</table>";

    document.getElementById("attendanceLogs").innerHTML = html;
}

function downloadLogs() {
    let logs = localStorage.getItem("attendance");
    const blob = new Blob([logs], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "attendance_logs.json";
    a.click();
}


// ===================== STUDENT ATTENDANCE ======================
function enrollAttendance() {
    const face = document.getElementById("enterFaceId").value.trim();
    const name = localStorage.getItem("loggedUser");

    let students = JSON.parse(localStorage.getItem("students") || "[]");
    const found = students.find(s => s.name === name && s.faceId === face);

    if (!found) {
        alert("Incorrect Face ID!");
        return;
    }

    let logs = JSON.parse(localStorage.getItem("attendance") || "[]");
    logs.push({
        name,
        face,
        time: new Date().toLocaleString()
    });

    localStorage.setItem("attendance", JSON.stringify(logs));
    alert("Attendance Recorded!");
}


// ===================== LOGOUT ======================
function logout() {
    localStorage.removeItem("loggedUser");
    location.href = "index.html";
}


// Auto-load students in admin dashboard
if (location.href.includes("admin-dashboard")) {
    loadStudents();
}
