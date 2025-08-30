if (process.env.NODE_ENV !== "production") {
    require("dotenv").config()
}


const port = 3000;

const mysql = require('mysql2');

// Create a MySQL connection
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'nnrg@2231',
    database: 'clockworkfocus',
});

// Connect to the MySQL database
connection.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL database');
});

// Importing Libraies that we installed using npm

const express = require("express")
const app = express()
const bcrypt = require("bcrypt") // Importing bcrypt package
const passport = require("passport")
const initializePassport = require("./passport-config")
const flash = require("express-flash")
const session = require("express-session")
const methodOverride = require("method-override")

initializePassport(
    passport,
    email => users.find(user => user.email === email),
    id => users.find(user => user.id === id)
    )



const users = []

app.use(express.urlencoded({extended: false}))
app.use(flash())
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false, // We wont resave the session variable if nothing is changed
    saveUninitialized: false
}))
app.use(passport.initialize()) 
app.use(passport.session())
app.use(methodOverride("_method"))


// Configuring the login post functionality
app.post("/login", checkNotAuthenticated, passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/login",
    failureFlash: true
}))

// Configuring the register post functionality
app.post("/register", checkNotAuthenticated, async (req, res) => {

    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10)
        users.push({
            id: Date.now().toString(), 
            name: req.body.name,
            email: req.body.email,
            password: hashedPassword,
        })
        console.log(users); // Display newly registered in the console
        res.redirect("/login")
        
    } catch (e) {
        console.log(e);
        res.redirect("/register")
    }
})



// Define an endpoint to add a task to the database
app.post('/addTask', (req, res) => {
    const { task_list, status } = req.body;
    const sql = 'INSERT INTO todolist (task_list, status) VALUES ("play", "incomplete")';
    connection.query(sql, [task_list, status], (err, result) => {
        if (err) {
            console.error('Error inserting task:', err);
            res.status(500).send('Error inserting task');
            return;
        }
        console.log('Task inserted:', result);
        res.sendStatus(200);
    });
});
/*
app.get('/profile', (req, res) => {
    // Replace these with actual user data retrieved from a database or another source
    const userData = {
        username: 'John Doe',
        email: 'john.doe@example.com',
    };newTask

    res.render('profile', userData);
});*/


// Routes
app.get('/', checkAuthenticated, (req, res) => {
    res.render("index.ejs", {name: req.user.name})
})

app.get('/login', checkNotAuthenticated, (req, res) => {
    res.render("login.ejs")
})

app.get('/register', checkNotAuthenticated, (req, res) => {
    res.render("register.ejs")
})
app.get('/mainindex', checkNotAuthenticated, (req, res) => {
    res.render("mainindex.ejs")
})
app.get('/pm', checkNotAuthenticated, (req, res) => {
    res.render("pm.ejs")
})
app.get('/todo', checkNotAuthenticated, (req, res) => {
    res.render("todo.ejs")
})
app.get('/profile', checkNotAuthenticated, (req, res) => {
    res.render("profile.ejs")
})
app.post('/mainindex', function (req, res) {
    // Do the task with the form data submitted
    // Redirect to form2/file 2
    res.redirect("login.ejs")
})
app.post('/pm', function (req, res) {
    // Do the task with the form data submitted
    // Redirect to form2/file 2
    res.render("pm.ejs")
})
app.post('/todo', function (req, res) {
    // Do the task with the form data submitted
    // Redirect to form2/file 2
    res.render("todo.ejs")
})
app.post('/profile', function (req, res) {
    // Do the task with the form data submitted
    // Redirect to form2/file 2
    res.render("profile.ejs")
})
// End Routes

// app.delete('/logout', (req, res) => {
//     req.logOut()
//     res.redirect('/login')
//   })

app.delete("/logout", (req, res) => {
    req.logout(req.user, err => {
        if (err) return next(err)
        res.redirect("/")
    })
})


function checkAuthenticated(req, res, next){
    if(req.isAuthenticated()){
        return next()
    }
    res.redirect("/login")
}

function checkNotAuthenticated(req, res, next){
    if(req.isAuthenticated()){
        return res.redirect("/")
    }
    next()
}
/*
app.listen(3306, () => {
    console.log("Listening....");
})*/




const bodyParser = require('body-parser');

app.use(bodyParser.urlencoded({ extended: false }));

app.get('/todo', (req, res) => {
    res.render("todo.ejs")
  // Render your to-do list page with the form
  // Include HTML form elements for users to input tasks
});


app.put('/updateTask', (req, res) => {
    const { task, status } = req.body;
    const sql = 'UPDATE todolist SET status = ? WHERE task_list = ?';
    connection.query(sql, [status, task], (err, result) => {
        if (err) {
            console.error('Error updating task:', err);
            res.status(500).send('Error updating task');
            return;
        }
        console.log('Task updated:', result);
        res.sendStatus(200);
    });
});
// Endpoint to get tasks from the database
app.get('/getTasks', (req, res) => {
    const sql = 'SELECT * FROM todolist';
    connection.query(sql, (err, results) => {
        if (err) {
            console.error('Error selecting tasks:', err);
            res.status(500).send('Error selecting tasks');
            return;
        }
        console.log('Tasks selected:', results);
        res.json(results); // Send the tasks as JSON to the client
    });
});

// Add this code to your existing server-side JavaScript code

// Define an endpoint to delete a task from the database
app.delete('/deleteTask', (req, res) => {
    const taskText = req.body.task;
    const sql = 'DELETE FROM todolist WHERE task_list = NULL';
    connection.query(sql, [taskText], (err, result) => {
        if (err) {
            console.error('Error deleting task:', err);
            res.status(500).send('Error deleting task');
            return;
        }
        console.log('Task deleted:', result);
        res.sendStatus(200);
    });
});


app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
