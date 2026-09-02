let user=[
  {name: "Rahul",
    age: 20},
  {name : "Priya",
    age :22}
];


let userName=user.findIndex(
  (value)=>{
   return value.name==="Priya"
      
  }
)

console.log(userName);