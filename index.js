const express = require('express');

const app = express();
const fs= require('fs')
// Built-in middleware for parsing form data and JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('Hello! This is my first Express application.');
});

// Start server
const PORT = Number(process.env.PORT || 5000);

app.get('/about', function (req, res) {
    res.send('This is a basic Express application');
});

app.get('/users/:userId/books/:bookId', function (req, res) {
    res.send(req.params);
});

app.get('/GetStudents', (req, res) => {
    fs.readFile(__dirname + '/Students.json', 'utf8', (err, data) => {

        if (err) {
            return res.status(500).json({
                status: false,
                statusCode: 500,
                message: 'Error reading Students.json'
            });
        }

        res.status(200).json({
            status: true,
            statusCode: 200,
            requestedAt: new Date().toISOString(),
            requestUrl: req.originalUrl,
            requestMethod: req.method,
            studentData: JSON.parse(data)
        });
    });
});

app.get('/GetStudent/:id', (req, res) => {

    console.log("GetStudent called");

    fs.readFile(__dirname + "/Students.json", "utf8", (err, data) => {

        if (err) {
            return res.status(500).json({
                status: false,
                statusCode: 500,
                message: "Error reading Students.json"
                
            });
        }

        const students = JSON.parse(data);
        const student = students["Student" + req.params.id];

        console.log(student);

        if (student) {
            res.status(200).json(student);
        } else {
            res.status(404).json({
                status: false,
                statusCode: 404,
                message: "Student Not Found",
                requestedAt: new Date().toISOString(),
                requestUrl: req.originalUrl,
                requestMethod: req.method
            });
        }
    });
});
// showing html form
app.get('/studentinfo', (req, res) => {
    res.sendFile('StudentInfo.html', { root: __dirname });
});

app.post('/submit-data', (req, res) => {

    const name = req.body.firstName + ' ' + req.body.lastName;
    const age = req.body.myAge 
    const Gender = ' Gender: ' + req.body.gender;
    const qual = 'Qualification: ' + req.body.Qual;

    console.log(req.body.Qual);

    res.send({
        status: true,
        message: 'Form Details',
        data: {
            name: name,
            age: age,
            gender: Gender,
            qualification: qual
        }
    });
});
app.use(express.urlencoded({ extended: true }));
const mongoose = require('mongoose');
const {
    insertOne, insertMany,
    findAll,
    countDocuments,
    findFemalesOver30,
    deleteManyPersons,
    updateManyPersons
} = require('./Week4lab');

app.post('/insertOne', async (req, res) => {

    try {

        const result = await insertOne(
            req.body.name,
            req.body.age,
            req.body.gender,
            req.body.salary
        );

        res.status(201).json({
            status: true,
            message: "Person inserted successfully",
            data: result
        });

    } catch (err) {

        res.status(400).json({
            status: false,
            message: err.message
        });

    }
});
app.get('/Showform', (req, res) => {

    res.sendFile('Personform.html', {
        root: __dirname
    });

});
app.get('/persons', async (req, res) => {
    try {
        console.log("calling all find")
        const result = await findAll();
        res.json(result);
        console.log("result")
    } catch (err) {
        res.status(500).json(err);
    }
   
});


// Week 5 portfolio routes. Only the dedicated lab collection is used.
app.post('/insertMany', async (req, res) => {
    const rows = await insertMany();
    res.status(201).json({insertedCount: rows.length, names: rows.map(p => p.name)});
});
app.get('/findFemalesOver30', async (req, res) => {
    res.json(await findFemalesOver30());
});
app.get('/countDocuments', async (req, res) => {
    res.json({total: await countDocuments()});
});
app.put('/updateManyPersons', async (req, res) => {
    const result = await updateManyPersons();
    res.json({gender:'Female', salary:5555, matched:result.matchedCount, modified:result.modifiedCount});
});
app.delete('/deleteManyPersons', async (req, res) => {
    const result = await deleteManyPersons();
    res.json({minimumAge:45, deleted:result.deletedCount});
});
app.get('/lab', (req,res) => res.sendFile('Lab.html', {root:__dirname}));
app.use((req,res) => res.status(404).json({error:'Route not found'}));
app.use((err,req,res,next) => {
    console.error(err.message);
    res.status(500).json({error:'Request failed. Check the server terminal.'});
});
mongoose.connect('mongodb://127.0.0.1:27017/AbhimanWeek5DB')
    .then(() => {
        console.log('Connected to MongoDB | AbhimanWeek5DB.personCollection');
        app.listen(PORT,'127.0.0.1', () => {
            console.log('Server is running on port ' + PORT);
            console.log('Open http://127.0.0.1:' + PORT + '/lab');
            console.log('Abhiman Chand | Student ID 3238354');
        }).on('error', err => { console.error(err.message); process.exit(1); });
    }).catch(err => {console.error(err.message); process.exitCode = 1;});
