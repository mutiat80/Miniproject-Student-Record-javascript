
const students = [
    { name: "John", score: 75, course: "JavaScript" },
    { name: "Mary", score: 45, course: "Python" },
    { name: "David", score: 80, course: "HTML" },
    { name: "Sarah", score: 60, course: "CSS" }
];

//getting total
function calculateTotal(students) {
    let total = 0;

    for (const student of students) {
        total += student.score;
    }

    return total;
}


// 2. Write getAverage(students) to calculate average score
function getAverage(students) {
    let total = 0;

    for (let student of students) {
        total += student.score;
       
    }
    

    return total / students.length;
}

// 3. Use filter() to find students with a score of 50 or more
const passedStudents = students.filter(student => student.score >= 50);

// 4. Use map() to create a list of uppercase student names
const uppercaseNames = students.map(student => student.name.toUpperCase());

// 5. Print a report using for...of and template literals
console.log("===== STUDENT RECORDS REPORT =====");

for (let student of students) {
    console.log(`Name: ${student.name}, Score: ${student.score}, Course: ${student.course}`);
}

// 6. Display the average score

// Display total score
console.log("Total Score:", calculateTotal(students));

// Display average score
console.log("Average Score:", getAverage(students));

// Display students who scored 50 or more
console.log("Students with 50 or more:");

for (let student of passedStudents) {
    console.log(student.name);
}

// Display uppercase student names
console.log("Uppercase Student Names:", uppercaseNames);
