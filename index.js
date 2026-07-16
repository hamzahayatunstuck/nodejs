const express = require("express");

const app = express();

app.use(express.json())


const data = [{id: 1, name: "John"}, {id: 2, name: "Jane"}, {id: 3, name: "Jim"}];

app.get('/', (req, res)=>{
res.send("Hello World");    
})

app.post('/xyz', (req, res)=>{
  console.log(req.body);
  data.push({id: data.length + 1, name: req.body.name});
   res.send(data);
})


app.delete('/xyz/:id', (req, res)=>{
const id = req.params.id;
console.log(typeof id);
const  Updateddata = data.filter(item => item.id !== Number(id));
console.log(Updateddata);
  res.send(Updateddata);
})
app.listen(3000)


