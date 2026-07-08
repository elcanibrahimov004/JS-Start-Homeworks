"use strict"

// Task 1

let n = 5;
let m = 11;

for (let i = n; i <= m; i++) {
    if (i % 2 != 0) {
        console.log(i);
    }
}

// Task 2

let arr = [5, 4, 3];
let sum = 0;

for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
}
console.log(sum);

// Task 3

let arr = [2, 3, 4, 5, 6, 8, 9, 10];
let res = 0;

for (let i = 0; i <= arr.length; i++) {
    if (i % 2 != 1) {
        res++;
    }
}
console.log(res);

// Task 4

let n = 5;
let fact = 1;

for (let i = 1; i <= n; i++) {
    fact *= i;
}
console.log(fact);

// Task 5

let n = 10;
let count = 0;

for (let i = 1; i <= n; i++) {
    if (n % i === 0) {
        count++;
    }
}

if (count === 2) {
    console.log("Sade ededdir");
} else {
    console.log("Murekkeb ededdir");
}

// Students Task

let students = [
    {
        name: "Elcan",
        surname: "Ibrahimov",
        email: "elcan@gmail.com",
        age: 20
    },
    {
        name: "Abdulla",
        surname: "Mirzayev",
        email: "abdulla@gmail.com",
        age: 21
    },
    {
        name: "Subhan",
        surname: "Afandiyev",
        email: "subhan@gmail.com",
        age: 15
    }
];

// Task 7

let sum = 0;

for (let student of students) {
    sum += student.age;
}
console.log(sum);

// Task 8
let sum = 0;

for (let i = 0; i < students.length; i++) {
    sum += students[i].age;
}

let avg = sum / students.length;
console.log(avg);

// Task 9
let sum = 0;

for (let i = 0; i < students.length; i++) {
    sum += students[i].age;
}

let res = students.length * sum;
console.log(res);
