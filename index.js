import { OnlineCourse } from "./OnlineCourse.js";

const course1 = new OnlineCourse("Основы JavaScript", 36, true, "Coursera");
const course2 = new OnlineCourse("Архитектура ПО", 64, false, "Udemy");

const courses = [course1, course2];

courses.forEach((course) => course.show());

// Проверка copy() и clone()
const refCopy = course1.copy();
const clonedCourse = OnlineCourse.clone(course1);
console.log("Ссылка через copy() === course1:", refCopy === course1);
console.log("Клон через clone() === course1:", clonedCourse === course1);
