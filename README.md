# Online Course Management System (OCMS)
This is a simple React-based frontend application for an Online Course Management System. It connects to a backend API to handle user login, course listing, and course enrollment.
## 🚀 Features
- User Login (API-based)
- Fetch and display course list
- Enroll in courses
- Simple and interactive UI
- Uses React Hooks (useState, useEffect)
## 🛠️ Technologies Used
- React JS
- JavaScript (ES6+)
- Fetch API
- HTML & CSS (basic styling)
##  API Endpoints Used
- POST /login → User authentication  
- GET /courses → Get all available courses  
- POST /enroll → Enroll user in a course  
## 📂 Project Structure
ocms-fronte
│
├── public/
│   ├── index.html
│   └── favicon.ico
│
├── src/
│   ├── components/
│   │   ├── Login.js
│   │   ├── CourseList.js
│   │   ├── CourseItem.js
│   │   └── Enrollment.js
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── App.js
│   ├── index.js
│   └── App.css
│
├── package.json
└── README.md
Short explanation:
* components/ → UI parts like login and course display
* services/ → API calls (backend connection)
* App.js → Main app component
* index.js → Entry point of React app
* public/ → Static files
