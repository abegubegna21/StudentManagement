console.log("Student Management System started");
const studentForm = document.getElementById("studentForm");

if (studentForm) {
    studentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const department = document.getElementById("department").value;

        alert(
            "Student Registered Successfully!\n" +
            "Name: " + name +
            "\nEmail: " + email +
            "\nDepartment: " + department
        );

        studentForm.reset();
    });
}