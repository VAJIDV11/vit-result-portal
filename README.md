# 🎓 VIT Result Portal

A modern, responsive **Semester Result Portal** built with React and Vite for preparing and displaying student academic results.

The application allows users to enter student information, select a semester, enter MSE and ESE marks for four subjects, and generate a calculated semester result.

---

## ✨ Features

* 🎓 Student information management
* 📚 Semester selection
* 📖 Semester-wise subject selection
* 📝 MSE marks entry
* 📊 ESE marks entry
* 🧮 Automatic marks calculation
* 📈 Result summary
* 🏆 Grade calculation
* 📋 Detailed result table
* 🖨️ Print result functionality
* 📱 Fully responsive design
* 🎨 Modern and interactive user interface
* ✅ Input validation
* 🔄 Easy student information editing

---

## 📊 Result Calculation

The result uses the following weightage:

| Component | Weightage |
| --------- | --------: |
| MSE       |       30% |
| ESE       |       70% |

The final marks for each subject are calculated using:

```text
Final Marks = (MSE × 30%) + (ESE × 70%)
```

The application then uses the calculated marks to generate the corresponding result information.

---

## 📚 Supported Semesters

The portal supports semester-wise subjects.

### Semester I

* Problem Solving & Programming
* Web Development
* Linear Algebra & Differential Equations
* Computer Organization & Architecture

### Semester II

* Python For Beginners
* Calculus & Statistics
* Data Analytics
* Applied Electromechanics

### Semester III

* Data Structures-I
* Logic Design & Microprocessor
* Database Management System
* Object Oriented Programming

### Semester IV

* Data Structures-II
* Theory of Computation
* Internet Of Things
* Software Engineering

### Semester V

* Design & Analysis of Algorithm
* Computer Networks
* Web Technologies
* Data Science

---

## 🛠️ Technologies Used

* **React**
* **JavaScript**
* **HTML5**
* **CSS3**
* **Vite**
* **ESLint**

---

## 📁 Project Structure

```text
vit-result-portal/
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   │   └── hero.png
│   │
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Markstable.jsx
│   │   ├── ResultSummary.jsx
│   │   ├── ResultTable.jsx
│   │   └── StudentForm.jsx
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites

Make sure the following are installed:

* Node.js
* npm
* Git

You can verify Node.js and npm with:

```bash
node --version
npm --version
```

---

## 📥 Installation

Clone the repository:

```bash
git clone https://github.com/YOUR-USERNAME/vit-result-portal.git
```

Move into the project directory:

```bash
cd vit-result-portal
```

Install the required dependencies:

```bash
npm install
```

---

## ▶️ Run the Application

Start the Vite development server:

```bash
npm run dev
```

The terminal will display the local development URL.

Open that URL in your browser to use the application.

---

## 🏗️ Build for Production

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## 🖥️ Application Workflow

```text
Enter Student Information
          ↓
Select Semester
          ↓
Load Semester Subjects
          ↓
Enter MSE Marks
          ↓
Enter ESE Marks
          ↓
Calculate Final Marks
          ↓
Generate Result
          ↓
View Result Summary
          ↓
Print Result
```

---

## 📸 Screenshots

Add screenshots of the application here.

Example:

```text
screenshots/
├── home.png
├── student-form.png
├── marks-table.png
└── result.png
```

You can display them in this README using:

```markdown
![Home Page](screenshots/home.png)

![Result Page](screenshots/result.png)
```

---

## 🎯 Project Objective

The objective of this project is to design and develop a responsive semester result preparation website using React.

The project demonstrates:

* React component-based architecture
* State management
* Form handling
* Input validation
* Dynamic subject rendering
* Conditional rendering
* Automatic calculations
* Responsive UI development
* Print functionality

---

## 🔮 Future Enhancements

Possible future improvements include:

* Student login and authentication
* Database integration
* Student result history
* Faculty/admin dashboard
* PDF result generation
* Result search using PRN
* Backend API integration
* Cloud deployment
* Persistent student records

---

## 👨‍💻 Author

**Your Name**

Computer Engineering Student

---

## 📄 License

This project is created for educational and academic purposes.
