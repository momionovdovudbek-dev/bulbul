//for (let index = 0; index < array.length; index++) {
//  const element = array[index];
 // console.log(element);
  
//}


const students = [
  {
    name:"ali",
    age:18,
    ball:90,
  },
    {
    name:"alisher",
    age:78,
    ball:80,
  },
    {
    name:"Vali",
    age:28,
    ball:70,
  },
    {
    name:"alsayid",
    age:38,
    ball:80,
  },
    {
    name:"ali bobo",
    age:58,
    ball:50,
  }
]

total = 0 
 {
 for (const student of students) {
   if (student.ball<=60)
  total++
  
 }
}
console.log(total);
