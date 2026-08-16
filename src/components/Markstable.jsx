function MarksTable({
    subjects,
    setSubjects,
    semester
}) {

    const handleChange = (
        index,
        field,
        value
    ) => {

        const updatedSubjects = [
            ...subjects
        ];

        updatedSubjects[index] = {
            ...updatedSubjects[index],
            [field]: value
        };

        setSubjects(updatedSubjects);
    };


    return (

        <div className="card marks-card">

            <div className="section-title">

                <div className="section-icon marks-icon">
                    📚
                </div>

                <div>
                    <h2>
                        Semester {semester} Subjects
                    </h2>

                    <p>
                        Enter MSE and ESE marks for each subject.
                    </p>
                </div>

            </div>


            <div className="marks-info">

                <div className="info-box mse-box">
                    <strong>
                        MSE
                    </strong>

                    <span>
                        Maximum 30 Marks
                    </span>
                </div>


                <div className="info-box ese-box">
                    <strong>
                        ESE
                    </strong>

                    <span>
                        Maximum 70 Marks
                    </span>
                </div>


                <div className="info-box total-box">
                    <strong>
                        Total
                    </strong>

                    <span>
                        Maximum 100 Marks
                    </span>
                </div>

            </div>


            <div className="table-container">

                <table>

                    <thead>

                        <tr>

                            <th>
                                #
                            </th>

                            <th>
                                Subject Code
                            </th>

                            <th>
                                Subject
                            </th>

                            <th>
                                MSE
                                <small>
                                    /30
                                </small>
                            </th>

                            <th>
                                ESE
                                <small>
                                    /70
                                </small>
                            </th>

                            <th>
                                Total
                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {subjects.map(
                            (subject, index) => {

                                const total =
                                    Number(
                                        subject.mse || 0
                                    ) +
                                    Number(
                                        subject.ese || 0
                                    );


                                return (

                                    <tr
                                        key={
                                            subject.code
                                        }
                                    >

                                        <td>
                                            <div className="number-badge">
                                                {index + 1}
                                            </div>
                                        </td>

                                        <td>
                                            <span className="subject-code">
                                                {subject.code}
                                            </span>
                                        </td>

                                        <td className="subject-name">
                                            {subject.name}
                                        </td>

                                        <td>

                                            <input
                                                type="number"
                                                min="0"
                                                max="30"
                                                value={
                                                    subject.mse
                                                }
                                                onChange={(e) =>
                                                    handleChange(
                                                        index,
                                                        "mse",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="0-30"
                                            />

                                        </td>

                                        <td>

                                            <input
                                                type="number"
                                                min="0"
                                                max="70"
                                                value={
                                                    subject.ese
                                                }
                                                onChange={(e) =>
                                                    handleChange(
                                                        index,
                                                        "ese",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="0-70"
                                            />

                                        </td>

                                        <td>

                                            <span className="live-total">
                                                {total}
                                            </span>

                                        </td>

                                    </tr>
                                );
                            }
                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default MarksTable;
