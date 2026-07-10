// Global State to hold data from API
let students = [];
let courseTitles = [];
let courses = [];

// DOM Elements
const loginView = document.getElementById('login-view');
const dashboardView = document.getElementById('dashboard-view');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const logoutBtn = document.getElementById('logout-btn');
const courseTbody = document.getElementById('course-tbody');

// App State
let isLoggedIn = false;

// Initialize App
function init() {
    checkLoginState();
    setupEventListeners();
}

// Authentication
function checkLoginState() {
    const username = document.getElementById("username").value;
    isLoggedIn = localStorage.getItem('isAdminLoggedIn') === 'true';
    if (isLoggedIn) {
        // alert("You are logged in as " + username);
        showDashboard();
    } else {
        showLogin();
    }
}

function showLogin() {
    loginView.classList.add('active');
    dashboardView.classList.remove('active');
}

function showDashboard() {
    loginView.classList.remove('active');
    dashboardView.classList.add('active');
    fetchDataAndRender();
}

function setupEventListeners() {
    // Login form submission
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;

        try {
            const response = await fetch('http://localhost:3000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: user, password: pass })
            });

            const data = await response.json();

            if (data.success) {
                localStorage.setItem('isAdminLoggedIn', 'true');
                loginError.style.display = 'none';
                checkLoginState();
                // clear form
                document.getElementById('username').value = '';
                document.getElementById('password').value = '';
            } else {
                loginError.textContent = data.message || 'Invalid credentials.';
                loginError.style.display = 'block';
            }
        } catch (error) {
            console.error('Login error:', error);
            loginError.textContent = 'Server error during login.';
            loginError.style.display = 'block';
        }
    });

    // Logout button
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('isAdminLoggedIn');
        checkLoginState();
    });
}

// Fetch Data from MySQL Backend
async function fetchDataAndRender() {
    try {
        const response = await fetch('http://localhost:3000/api/data');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        
        students = data.students;
        courseTitles = data.courseTitles;
        courses = data.courses;

        renderTable();
    } catch (error) {
        console.error('Error fetching data:', error);
        courseTbody.innerHTML = `<tr><td colspan="3" style="color: red; text-align: center;">Error loading data. Make sure the Node.js server is running and connected to MySQL.</td></tr>`;
    }
}

// Update course in MySQL Backend
async function updatecourseInDB(course) {
    try {
        const response = await fetch('http://localhost:3000/api/courses/update', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id: course.id,
                title_id: course.title_id,
                completed: course.completed
            })
        });

        if (!response.ok) {
            throw new Error('Failed to update course');
        }
        
        console.log('course updated in database successfully.');
    } catch (error) {
        console.error('Error updating course:', error);
        alert('Failed to save changes to the database.');
    }
}

// Render Table
function renderTable() {
    courseTbody.innerHTML = '';

    courses.forEach(course => {
        // Find associated student
        const student = students.find(e => e.id === course.stud_id);
        
        const tr = document.createElement('tr');

        // Column 1: student Name
        const tdStud = document.createElement('td');
        tdStud.textContent = student ? `${student.name} (${student.id})` : `Unknown student`;
        
        // Column 2: course Title (Dropdown)
        const tdTitle = document.createElement('td');
        const selectTitle = document.createElement('select');
        
        courseTitles.forEach(titleObj => {
            const option = document.createElement('option');
            option.value = titleObj.id;
            option.textContent = titleObj.title;
            if (titleObj.id === course.title_id) {
                option.selected = true;
            }
            selectTitle.appendChild(option);
        });

        selectTitle.addEventListener('change', (e) => {
            course.title_id = parseInt(e.target.value);
            console.log('Updated course Title locally:', course);
            updatecourseInDB(course);
        });

        tdTitle.appendChild(selectTitle);

        // Column 3: Status (Dropdown)
        const tdStatus = document.createElement('td');
        const selectStatus = document.createElement('select');
        selectStatus.className = course.completed ? 'status-true' : 'status-false';
        
        const optFalse = document.createElement('option');
        optFalse.value = "false";
        optFalse.textContent = "Pending";
        optFalse.selected = !course.completed;

        const optTrue = document.createElement('option');
        optTrue.value = "true";
        optTrue.textContent = "Completed";
        optTrue.selected = course.completed;

        selectStatus.appendChild(optFalse);
        selectStatus.appendChild(optTrue);

        selectStatus.addEventListener('change', (e) => {
            course.completed = e.target.value === 'true';
            selectStatus.className = course.completed ? 'status-true' : 'status-false';
            console.log('Updated course Status locally:', course);
            updatecourseInDB(course);
        });

        tdStatus.appendChild(selectStatus);

        // Append to row
        tr.appendChild(tdStud);
        tr.appendChild(tdTitle);
        tr.appendChild(tdStatus);

        courseTbody.appendChild(tr);
    });
}

// Start
init();