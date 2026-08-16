function ResultTable({ results }) {

    return (

        <div className="card result-table-card">

            <div className="section-title">

                <div className="section-icon result-icon">
                    📊
                </div>

                <div>
                    <h2>
                        Detailed Result
                    </h2>

                    <p>
                        Subject-wise semester performance
                    </p>
                </div>

            </div>


            <div className="table-container">

                <table className="result-table">

                    <thead>

                        <tr>

                            <th>
                                Subject
                            </th>

                            <th>
                                MSE
                            </th>

                            <th>
                                ESE
                            </th>

                            <th>
                                Total
                            </th>

                            <th>
                                Grade
                            </th>

                            <th>
                                Grade Point
                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {results.map(
                            (subject) => (

                                <tr
                                    key={
                                        subject.code
                                    }
                                >

                                    <td className="result-subject">
                                        {subject.name}
                                    </td>

                                    <td>
                                        {subject.mse}
                                    </td>

                                    <td>
                                        {subject.ese}
                                    </td>

                                    <td>
                                        <strong>
                                            {subject.total}
                                        </strong>
                                    </td>

                                    <td>

                                        <span
                                            className={`grade-badge grade-${subject.grade.replace(
                                                "+",
                                                "plus"
                                            )}`}
                                        >
                                            {subject.grade}
                                        </span>

                                    </td>

                                    <td>
                                        <strong>
                                            {subject.gradePoint}
                                        </strong>
                                    </td>

                                </tr>
                            )
                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default ResultTable;
