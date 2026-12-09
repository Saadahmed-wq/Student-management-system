import express from "express"
const app = express()  
const port = 3000
app.use(express.json())    


// Its an array, its using as a database

let students = [
    {
        id: 1,
        name: "Ali",
        age: 20,
        course: "JavaScript"
    },
    {
        id: 2,
        name: "Sara",
        age: 22,
        course: "React"
    },
    {
        id: 3,
        name: "Ahmed",
        age: 21,
        course: "Node.js"
    }
];

// its a "get method", the usage of this method is just reading data

app.get(`/students`, (req, res) => {
    res.json(students)
})

app.get(`/students/:id`, (req, res) => {

    let paramId = Number(req.params.id)
    let stdId = students.find(function (s) {

        return s.id === paramId

    })

    return res.json(stdId)
})

// Post method, this metjod adds new data in our database


app.post(`/createStudent`, (req, res)=>{

    students.push(req.body)
    res.json(students)
}) 

// PUT METHOD, we can change in existing database by using this method


app.put(`/updateStudent/:id`, (req, res) => {

    let paramId = Number(req.params.id)
    let stdId = students.find(function (s) {

        return s.id === paramId

    })

    if (stdId) {

        stdId.name = req.body.name
        stdId.age = req.body.age
        stdId.course = req.body.course

    } else {
        res.send("Student Not Found")
    }

    res.json(students)
})


// DELETE METHOD, by using this we can delete data from our databse 

app.delete(`/deleteStudent/:id`, (req, res) => {

    let paramId = Number(req.params.id)
  students = students.filter(function(s){
return s.id != paramId
  })

res.json(students)
})













app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})