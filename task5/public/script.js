let students = [];
let editingId = null;

const studentList = document.getElementById("studentList");
const totalStudents = document.getElementById("totalStudents");
const totalCourses = document.getElementById("totalCourses");

async function loadStudents() {
    const response = await fetch("/students");
    students = await response.json();
    displayStudents();
}

function displayStudents() {

    studentList.innerHTML = "";

    const search = document.getElementById("search").value.toLowerCase();

    const filtered = students.filter(student =>
        student.name.toLowerCase().includes(search)
    );

    const courseSet = new Set();

    filtered.forEach(student => {

        courseSet.add(student.course);

        studentList.innerHTML += `
        <div class="student-card">
            <h4>👤 ${student.name}</h4>
            <p>📧 ${student.email}</p>
            <p>📚 ${student.course}</p>

            <button class="btn btn-warning btn-sm"
                onclick="editStudent(${student.id})">
                ✏ Edit
            </button>

            <button class="btn btn-danger btn-sm"
                onclick="deleteStudent(${student.id})">
                🗑 Delete
            </button>
        </div>
        `;
    });

    totalStudents.innerHTML = students.length;
    totalCourses.innerHTML = courseSet.size;
}

document.getElementById("search").addEventListener("input", displayStudents);

document.getElementById("addBtn").addEventListener("click", async () => {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const course = document.getElementById("course").value;

    if(name==="" || email==="" || course===""){
        alert("Please fill all fields.");
        return;
    }

    if(editingId === null){

        await fetch("/students",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                name,
                email,
                course
            })
        });

    }else{

        await fetch("/students/"+editingId,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                name,
                email,
                course
            })
        });

        editingId = null;
        document.getElementById("addBtn").innerHTML = "➕ Add Student";
    }

    document.getElementById("name").value="";
    document.getElementById("email").value="";
    document.getElementById("course").value="";

    loadStudents();

});

async function deleteStudent(id){

    if(confirm("Delete this student?")){

        await fetch("/students/"+id,{
            method:"DELETE"
        });

        loadStudents();

    }

}

function editStudent(id){

    const student = students.find(s => s.id === id);

    document.getElementById("name").value = student.name;
    document.getElementById("email").value = student.email;
    document.getElementById("course").value = student.course;

    editingId = id;

    document.getElementById("addBtn").innerHTML = "💾 Update Student";

}

loadStudents();