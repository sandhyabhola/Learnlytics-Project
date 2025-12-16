// // src/utils/mockApi.js
// const USERS_KEY = "school_users";
// const STUDENTS_KEY = "school_students_example";

// function read(key){
//   try { return JSON.parse(localStorage.getItem(key) || "null"); } catch(e){ return null; }
// }
// function write(key, val){ localStorage.setItem(key, JSON.stringify(val)); }

// /* USERS */
// export async function saveUser(user){
//   const arr = read(USERS_KEY) || [];
//   arr.push(user);
//   write(USERS_KEY, arr);
//   return user;
// }

// export async function findUserById(id){
//   const arr = read(USERS_KEY) || [];
//   return arr.find(u => u.id === id) || null;
// }

// /* STUDENTS - seeded sample teacher-submitted marks */
// function seedStudents(){
//   if (read(STUDENTS_KEY)) return;
//   const classes = {};
//   for(let c=1;c<=10;c++){
//     const key = `Class-${c}`;
//     classes[key] = [];
//     for(let r=1;r<=12;r++){
//       const monthly = Math.floor(Math.random()*41)+40; // 40-80
//       const half = Math.floor(Math.random()*41)+40;
//       const annual = Math.floor(Math.random()*41)+40;
//       const totalMarks = monthly + half + annual;
//       const percentage = Math.round((totalMarks / 300) * 100);
//       classes[key].push({
//         roll: r,
//         name: `Student ${c}-${r}`,
//         monthly,
//         half,
//         annual,
//         attendance: `${Math.floor(Math.random()*21)+70}%`,
//         percentage
//       });
//     }
//   }
//   write(STUDENTS_KEY, classes);
// }

// export async function getStudentsByClass(className){
//   seedStudents();
//   const map = read(STUDENTS_KEY) || {};
//   return new Promise((res) => {
//     setTimeout(()=> res(map[className] || []), 400);
//   });
// }
