// Task 1: Load data from LocalStorage
let students = JSON.parse(localStorage.getItem("students")) || [];

// Task 2: Calculate grade
function getGrade(average) {
    if (average >= 80) {
        return "A+";
    } else if (average >= 70) {
        return "A";
    } else if (average >= 60) {
        return "A-";
    } else if (average >= 50) {
        return "B";
    } else if (average >= 40) {
        return "C";
    } else {
        return "F";
    }
}

// Task 3: Save data to LocalStorage
function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Task 4: Add a new student result
function addStudent(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const id = document.getElementById("studentId").value.trim();
    const englishInput = document.getElementById("english").value;
    const mathInput = document.getElementById("math").value;
    const computerInput = document.getElementById("computer").value;

    const message = document.getElementById("message");

    if (name === "" || id === "" || englishInput === "" || mathInput === "" || computerInput === "") {
        message.textContent = "Please fill in all fields.";
        return;
    }

    const english = Number(englishInput);
    const math = Number(mathInput);
    const computer = Number(computerInput);

    if (
        !Number.isFinite(english) || english < 0 || english > 100 ||
        !Number.isFinite(math) || math < 0 || math > 100 ||
        !Number.isFinite(computer) || computer < 0 || computer > 100
    ) {
        message.textContent = "Marks must be between 0 and 100.";
        return;
    }

    const existingStudent = students.find(student => student.id.toLowerCase() === id.toLowerCase());
    if (existingStudent) {
        message.textContent = "This Student ID already exists.";
        return;
    }

    const marks = [english, math, computer];
    const total = marks.reduce((sum, mark) => sum + mark, 0);
    const average = total / marks.length;
    const grade = getGrade(average);

    const student = {
        name: name,
        id: id,
        marks: marks,
        total: total,
        average: average,
        grade: grade
    };

    students.push(student);
    saveData();
    document.getElementById("resultForm").reset();
    message.textContent = "Student result added successfully!";
    displayStudents();
}

// Task 5: Display student results
function displayStudents() {
    const resultTable = document.getElementById("resultTable");
    resultTable.innerHTML = "";

    const searchText = document.getElementById("searchInput").value.toLowerCase();
    const selectedGrade = document.getElementById("gradeFilter").value;

    const filteredStudents = students.filter(student => {
        const matchesSearch =
            student.name.toLowerCase().includes(searchText) ||
            student.id.toLowerCase().includes(searchText);
        const matchesGrade = selectedGrade === "All" || student.grade === selectedGrade;
        return matchesSearch && matchesGrade;
    });

    filteredStudents.forEach(student => {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        const idCell = document.createElement("td");
        idCell.textContent = student.id;

        const totalCell = document.createElement("td");
        totalCell.textContent = student.total;

        const averageCell = document.createElement("td");
        averageCell.textContent = student.average.toFixed(2);

        const gradeCell = document.createElement("td");
        gradeCell.textContent = student.grade;

        const actionCell = document.createElement("td");
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.addEventListener("click", function () {
            deleteStudent(student.id);
        });
        actionCell.appendChild(deleteBtn);

        row.append(nameCell, idCell, totalCell, averageCell, gradeCell, actionCell);
        resultTable.appendChild(row);
    });

    const totalMarksSum = students.reduce((sum, student) => sum + student.total, 0);
    const classAverage = students.length > 0 ? totalMarksSum / (students.length * 3) : 0;

    document.getElementById("summary").textContent =
        `Total Students: ${students.length} | Class Average: ${classAverage.toFixed(2)}`;
}

// Task 6: Delete student result
function deleteStudent(id) {
    const student = students.find(s => s.id === id);
    if (!student) {
        return;
    }

    if (confirm(`Delete result of ${student.name}?`)) {
        students = students.filter(s => s.id !== id);
        saveData();
        displayStudents();
    }
}

// Task 7: Event handling
document.getElementById("resultForm").addEventListener("submit", addStudent);
document.getElementById("searchInput").addEventListener("input", displayStudents);
document.getElementById("gradeFilter").addEventListener("change", displayStudents);

// Task 8: Initial display
displayStudents();