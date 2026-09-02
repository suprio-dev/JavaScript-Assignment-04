let user=[
  {name: "Rahul",
    age: 20},
  {name : "Priya",
    age :22}
];


let userName=user.find(
  (value)=>{
   return value.name==="Rahul"
      
  }
)

console.log(userName);