
// 1. IMPORT 
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

// 2. APP
const app = express();
app.use(cors());
app.use(express.json());

// 3. DB CONNECTIVITY
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'raksh',
    database: 'EXAM'
});

db.connect(err => {
    if (err) {
        console.log("DB Error:", err);
    } else {
        console.log("MySQL Connected ✅");
    }
});

// 4. TEST 
app.get('/', (req, res) => {
    res.send("Server is running ✅");
});

app.get('/test', (req, res) => {
    res.send("API working ✅");
});


//  5. MAIN APIs 

//  TO GET COLLEGES
app.get('/colleges/:facultyCode', (req, res) => {
    const facultyCode = req.params.facultyCode;

    console.log("👉 Colleges API HIT:", facultyCode);

    db.query(
        "SELECT * FROM CollegeMaster WHERE FacultyCode = ?",
        [facultyCode],
        (err, result) => {
            if (err) {
                console.log("DB Error:", err);
                return res.status(500).send(err);
            }

            console.log("👉 Colleges Data:", result);
            res.json(result);
        }
    );
});

// TO GET COURSES
app.get('/courses/:facultyCode', (req, res) => {
    const facultyCode = req.params.facultyCode;

    console.log("👉 Courses API HIT:", facultyCode);

    db.query(
        "SELECT * FROM CourseMaster WHERE FacultyCode = ?",
        [facultyCode],
        (err, result) => {
            if (err) {
                console.log("DB Error:", err);
                return res.status(500).send(err);
            }

            console.log("👉 Courses Data:", result);
            res.json(result);
        }
    );
});

// TO REGISTER
app.post('/register', (req, res) => {
    console.log("👉 DATA RECEIVED:", req.body);

    const data = req.body;

    const registrationNo = `${data.FacultyCode}_${data.CollegeCode}_0001`;

    db.query(
        `INSERT INTO Registration 
        (RegistrationNo, FacultyCode, CollegeCode, CourseCode, StudentName, Address, MobileNumber, EmailID, Gender)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            registrationNo,
            data.FacultyCode,
            data.CollegeCode,
            data.CourseCode,
            data.StudentName,
            data.Address,
            data.MobileNumber,
            data.EmailID,
            data.Gender
        ],
        (err) => {
            if (err) {
                console.log("Insert Error:", err);
                return res.send("Insert error");
            }

            res.send("Inserted Successfully ✅");
        }
    );
});

//   SERVER
app.listen(7000, () => {
    console.log("🚀 Server running on http://localhost:7000");
});