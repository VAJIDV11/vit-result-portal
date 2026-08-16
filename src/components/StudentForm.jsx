function StudentForm({
    student,
    onStudentChange
}) {

    const handleNameChange = (e) => {

        const value = e.target.value;

        // Only alphabets and spaces
        if (/^[A-Za-z ]*$/.test(value)) {

            onStudentChange(
                "name",
                value
            );
        }
    };


    const handlePRNChange = (e) => {

        const value = e.target.value;

        // Only numbers
        if (/^[0-9]*$/.test(value)) {

            onStudentChange(
                "prn",
                value
            );
        }
    };


    return (

        <div className="card student-card">

            <div className="section-title">

                <div className="section-icon">
                    👨‍🎓
                </div>

                <div>
                    <h2>
                        Student Information
                    </h2>

                    <p>
                        Enter student details to prepare the semester result.
                    </p>
                </div>

            </div>


            <div className="student-grid">

                <div className="form-group">

                    <label>
                        Student Name
                        <span>*</span>
                    </label>

                    <input
                        type="text"
                        value={student.name}
                        onChange={
                            handleNameChange
                        }
                        placeholder="Enter student name"
                    />

                    <small>
                        Alphabets and spaces only
                    </small>

                </div>


                <div className="form-group">

                    <label>
                        PRN
                        <span>*</span>
                    </label>

                    <input
                        type="text"
                        inputMode="numeric"
                        value={student.prn}
                        onChange={
                            handlePRNChange
                        }
                        placeholder="Enter PRN number"
                    />

                    <small>
                        Numbers only
                    </small>

                </div>


                <div className="form-group">

                    <label>
                        Branch
                        <span>*</span>
                    </label>

                    <select
                        value={student.branch}
                        onChange={(e) =>
                            onStudentChange(
                                "branch",
                                e.target.value
                            )
                        }
                    >

                        <option value="">
                            Select Branch
                        </option>

                        <option value="Computer Engineering">
                            Computer Engineering
                        </option>

                        <option value="Information Technology">
                            Information Technology
                        </option>

                        <option value="Electronics Engineering">
                            Electronics Engineering
                        </option>

                        <option value="Electronics & Telecommunication">
                            Electronics & Telecommunication
                        </option>

                        <option value="Mechanical Engineering">
                            Mechanical Engineering
                        </option>

                        <option value="Civil Engineering">
                            Civil Engineering
                        </option>

                    </select>

                </div>


                <div className="form-group">

                    <label>
                        Semester
                        <span>*</span>
                    </label>

                    <select
                        value={student.semester}
                        onChange={(e) =>
                            onStudentChange(
                                "semester",
                                e.target.value
                            )
                        }
                    >

                        <option value="">
                            Select Semester
                        </option>

                        <option value="I">
                            Semester I
                        </option>

                        <option value="II">
                            Semester II
                        </option>

                        <option value="III">
                            Semester III
                        </option>

                        <option value="IV">
                            Semester IV
                        </option>

                        <option value="V">
                            Semester V
                        </option>

                        <option value="VI">
                            Semester VI
                        </option>

                        <option value="VII">
                            Semester VII
                        </option>

                        <option value="VIII">
                            Semester VIII
                        </option>

                    </select>

                </div>

            </div>

        </div>
    );
}

export default StudentForm;
