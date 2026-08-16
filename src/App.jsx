
import { useState } from "react";

import Header from "./components/Header";
import StudentForm from "./components/StudentForm";
import MarksTable from "./components/MarksTable";
import ResultTable from "./components/ResultTable";
import ResultSummary from "./components/ResultSummary";

import "./App.css";

const semesterSubjects = {
    I: [
        "Problem Solving & Programming",
        "Web Development",
        "Linear Algebra & Differential Equations",
        "Computer Organization & Architecture"
    ],

    II: [
        "Python For Beginners",
        "Calculus & Statistics",
        "Data Analytics",
        "Applied Electromechanics"
    ],

    III: [
        "Data Structures-I",
        "Logic Design & Microprocessor",
        "Database Management System",
        "Object Oriented Programming"
    ],

    IV: [
        "Data Structures-II",
        "Theory of Computation",
        "Internet Of Things",
        "Software Engineering"
    ],

    V: [
        "Design & Analysis of Algorithm",
        "Computer Networks",
        "Web Technologies",
        "Data Science"
    ],

    VI: [
        "Artificial Intelligence",
        "Cloud Computing",
        "Software Testing",
        "Elective-I"
    ],

    VII: [
        "Machine Learning",
        "Cyber Security",
        "Big Data Analytics",
        "Elective-II"
    ],

    VIII: [
        "Project Work",
        "Internship / Seminar",
        "Professional Elective",
        "Open Elective"
    ]
};


const createSubjects = (semester) => {

    return semesterSubjects[semester].map(
        (name, index) => ({
            code: `${semester}-${String(index + 1).padStart(2, "0")}`,
            name,
            mse: "",
            ese: "",
            credits: 3
        })
    );
};


function App() {

    const [student, setStudent] = useState({
        name: "",
        prn: "",
        branch: "",
        semester: ""
    });


    const [subjects, setSubjects] = useState([]);


    const [results, setResults] = useState([]);


    const [summary, setSummary] = useState(null);


    const handleStudentChange = (name, value) => {

        setStudent((previous) => ({
            ...previous,
            [name]: value
        }));


        if (name === "semester") {

            setSubjects(createSubjects(value));

            setResults([]);

            setSummary(null);
        }
    };


    const getGrade = (marks) => {

        if (marks >= 90)
            return {
                grade: "O",
                point: 10
            };

        if (marks >= 80)
            return {
                grade: "A+",
                point: 9
            };

        if (marks >= 70)
            return {
                grade: "A",
                point: 8
            };

        if (marks >= 60)
            return {
                grade: "B+",
                point: 7
            };

        if (marks >= 50)
            return {
                grade: "B",
                point: 6
            };

        if (marks >= 40)
            return {
                grade: "C",
                point: 5
            };

        return {
            grade: "F",
            point: 0
        };
    };


    const calculateResult = () => {

        if (!student.name.trim()) {
            alert("Please enter student name.");
            return;
        }


        if (!/^[A-Za-z ]+$/.test(student.name.trim())) {
            alert(
                "Student name should contain only alphabets and spaces."
            );
            return;
        }


        if (!student.prn.trim()) {
            alert("Please enter PRN.");
            return;
        }


        if (!/^[0-9]+$/.test(student.prn.trim())) {
            alert(
                "PRN should contain numbers only."
            );
            return;
        }


        if (!student.branch) {
            alert("Please select a branch.");
            return;
        }


        if (!student.semester) {
            alert("Please select a semester.");
            return;
        }


        if (subjects.length === 0) {
            alert(
                "Please select a semester to load subjects."
            );
            return;
        }


        for (const subject of subjects) {

            const mse = Number(subject.mse);

            const ese = Number(subject.ese);


            if (
                subject.mse === "" ||
                subject.ese === ""
            ) {
                alert(
                    `Please enter marks for ${subject.name}.`
                );
                return;
            }


            if (mse < 0 || mse > 30) {
                alert(
                    `MSE marks for ${subject.name} must be between 0 and 30.`
                );
                return;
            }


            if (ese < 0 || ese > 70) {
                alert(
                    `ESE marks for ${subject.name} must be between 0 and 70.`
                );
                return;
            }
        }


        const calculatedResults =
            subjects.map((subject) => {

                const mse = Number(subject.mse);

                const ese = Number(subject.ese);

                const total = mse + ese;

                const gradeInfo =
                    getGrade(total);


                return {
                    ...subject,
                    total,
                    grade: gradeInfo.grade,
                    gradePoint: gradeInfo.point
                };
            });


        setResults(calculatedResults);


        const totalMarks =
            calculatedResults.reduce(
                (sum, subject) =>
                    sum + subject.total,
                0
            );


        const maxMarks =
            subjects.length * 100;


        const percentage =
            (totalMarks / maxMarks) * 100;


        const totalCredits =
            calculatedResults.reduce(
                (sum, subject) =>
                    sum + subject.credits,
                0
            );


        const weightedPoints =
            calculatedResults.reduce(
                (sum, subject) =>
                    sum +
                    subject.gradePoint *
                    subject.credits,
                0
            );


        const sgpa =
            weightedPoints / totalCredits;


        const status =
            calculatedResults.some(
                (subject) =>
                    subject.grade === "F"
            )
                ? "FAIL"
                : "PASS";


        setSummary({
            totalMarks,
            maxMarks,
            percentage:
                percentage.toFixed(2),
            sgpa:
                sgpa.toFixed(2),
            status
        });


        setTimeout(() => {
            document
                .getElementById("result-section")
                ?.scrollIntoView({
                    behavior: "smooth"
                });
        }, 100);
    };


    const printResult = () => {
        window.print();
    };


    return (
        <div className="app">

            <Header />


            <main className="container">

                <div className="page-tabs">

                    <div className="active-tab">
                        📋 Result Preparation
                    </div>

                    <div className="tab">
                        🎓 Academic Result
                    </div>

                </div>


                <StudentForm
                    student={student}
                    onStudentChange={
                        handleStudentChange
                    }
                />


                {student.semester && (
                    <MarksTable
                        subjects={subjects}
                        setSubjects={setSubjects}
                        semester={student.semester}
                    />
                )}


                {student.semester && (

                    <div className="button-container">

                        <button
                            className="calculate-btn"
                            onClick={calculateResult}
                        >
                            🧮 Calculate Result
                        </button>

                    </div>
                )}


                {results.length > 0 && summary && (

                    <div
                        id="result-section"
                        className="result-area"
                    >

                        <div className="result-header">

                            <div>
                                <h2>
                                    Semester Result
                                </h2>

                                <p>
                                    VIT Academic Result Portal
                                </p>
                            </div>


                            <button
                                className="print-btn"
                                onClick={printResult}
                            >
                                🖨️ Print Result
                            </button>

                        </div>


                        <div className="student-result-info">

                            <div>
                                <span>
                                    Student Name
                                </span>

                                <strong>
                                    {student.name}
                                </strong>
                            </div>


                            <div>
                                <span>
                                    PRN
                                </span>

                                <strong>
                                    {student.prn}
                                </strong>
                            </div>


                            <div>
                                <span>
                                    Branch
                                </span>

                                <strong>
                                    {student.branch}
                                </strong>
                            </div>


                            <div>
                                <span>
                                    Semester
                                </span>

                                <strong>
                                    Semester{" "}
                                    {student.semester}
                                </strong>
                            </div>

                        </div>


                        <ResultTable
                            results={results}
                        />


                        <ResultSummary
                            summary={summary}
                        />

                    </div>
                )}

            </main>

        </div>
    );
}

export default App;

