class Student {

    // Private Fields
    #name;
    #grades;
    #attendance;

    // Constructor
    constructor(name, grades, attendance) {
        this.name = name;
        this.grades = grades;
        this.attendance = attendance;
    }

    // Name Setter
    set name(value) {
        if (!value || value.trim() === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        this.#name = value.trim();
    }

    // Grades Setter
    set grades(values) {

        if (!Array.isArray(values) || values.length !== 3) {
            throw new Error("يجب إدخال درجات المواد الثلاث");
        }

        const checkedGrades = values.map(grade => {

            if (grade === "" || grade === null || grade === undefined) {
                throw new Error("من فضلك أدخل جميع الدرجات");
            }

            const numberGrade = Number(grade);

            if (!Number.isFinite(numberGrade) || numberGrade < 0 || numberGrade > 100) {
                throw new Error("الدرجة يجب أن تكون بين 0 و100");
            }

            return numberGrade;
        });

        this.#grades = checkedGrades;
    }

    // Attendance Setter
    set attendance(value) {

        if (value === "" || value === null || value === undefined) {
            throw new Error("من فضلك أدخل نسبة الحضور");
        }

        const numberAttendance = Number(value);

        if (!Number.isFinite(numberAttendance) || numberAttendance < 0 || numberAttendance > 100) {
            throw new Error("نسبة الحضور يجب أن تكون بين 0 و100");
        }

        this.#attendance = numberAttendance;
    }

    // Getters
    get name() {
        return this.#name;
    }

    get grades() {
        return [...this.#grades];
    }

    get attendance() {
        return this.#attendance;
    }

    // Calculate Average
    getAverage() {
        const total = this.#grades.reduce((sum, grade) => sum + grade, 0);
        return total / this.#grades.length;
    }

}
let studentsList=[];
// Get Inputs
const studentName = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendance = document.getElementById("attendance");

// Get Buttons
const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

// Get Display Areas
const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");
addStudentBtn.onclick = function () {

    try {

        const student = new Student(
            studentName.value,
            [
                grade1.value,
                grade2.value,
                grade3.value
            ],
            attendance.value
        );

        studentsList.push(student);

        const studentItem = document.createElement("p");
        studentItem.textContent = student.name;

        studentsBox.appendChild(studentItem);

        errorBox.textContent = "";
        reportBox.textContent = "";

        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

    } catch (error) {

        errorBox.textContent = error.message;

    }

};
mercyBtn.onclick = function () {

    // Filter: Get students with average between 40 and 49
    const strugglingStudents = studentsList.filter(student => {
        const average = student.getAverage();
        return average >= 40 && average <= 49;
    });

    // Check if there are no struggling students
    if (strugglingStudents.length === 0) {
        reportBox.innerHTML = `
            <p>لا يوجد طلاب متعثرون في الوقت الحالي.</p>
            <p>عدد الطلاب المتعثرين: 0</p>
        `;
        return;
    }

    // Map: Add 5 grace marks to each average
    const adjustedStudents = strugglingStudents.map(student => {
        return {
            name: student.name,
            newAverage: student.getAverage() + 5
        };
    });

    // Reduce: Calculate total of new averages
    const totalAverage = adjustedStudents.reduce((sum, student) => {
        return sum + student.newAverage;
    }, 0);

    // Calculate general average
    const generalAverage = totalAverage / adjustedStudents.length;

    // Display Final Report
    reportBox.innerHTML = `
        <h5>تقرير لجنة الرأفة</h5>

        <p>عدد الطلاب المتعثرين: ${adjustedStudents.length}</p>

        <h6>أسماء الطلاب ومتوسط درجاتهم بعد الرأفة:</h6>

        ${adjustedStudents.map(student => `
            <p>
                اسم الطالب: ${student.name}
                - المتوسط بعد الرأفة: ${student.newAverage.toFixed(2)}
            </p>
        `).join("")}

        <h6>
            المتوسط العام بعد الرأفة:
            ${generalAverage.toFixed(2)}
        </h6>
    `;
};