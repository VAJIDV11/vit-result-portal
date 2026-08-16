function ResultSummary({ summary }) {

    return (

        <div className="summary-grid">

            <div className="summary-card marks-summary">

                <div className="summary-icon">
                    📝
                </div>

                <span>
                    Total Marks
                </span>

                <strong>
                    {summary.totalMarks}
                    <small>
                        /{summary.maxMarks}
                    </small>
                </strong>

            </div>


            <div className="summary-card percentage-summary">

                <div className="summary-icon">
                    📈
                </div>

                <span>
                    Percentage
                </span>

                <strong>
                    {summary.percentage}%
                </strong>

            </div>


            <div className="summary-card sgpa-summary">

                <div className="summary-icon">
                    🎓
                </div>

                <span>
                    SGPA
                </span>

                <strong>
                    {summary.sgpa}
                </strong>

            </div>


            <div
                className={`summary-card ${
                    summary.status === "PASS"
                        ? "pass-summary"
                        : "fail-summary"
                }`}
            >

                <div className="summary-icon">
                    {summary.status === "PASS"
                        ? "✅"
                        : "❌"}
                </div>

                <span>
                    Result Status
                </span>

                <strong>
                    {summary.status}
                </strong>

            </div>

        </div>
    );
}

export default ResultSummary;
