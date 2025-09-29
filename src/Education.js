import React from 'react'

function Education() {
     const educationData = [
    { course: 'BTECH', year: 2023, percentage: '85%' },
    { course: 'INTERMEDIATE', year: 2019, percentage: '78%' },
    { course: 'SSC', year: 2017, percentage: '90%' },
  ];
    return (
        <div>
            <section id="Education" className="container my-5">
                <h2 className="text-center mb-4">Education</h2>
                <div className="table-responsive">
                    <table className="table table-bordered table-striped text-center">
                        <thead className="table-primary">
                            <tr>
                                <th>Courses</th>
                                <th>Year of Passing</th>
                                <th>Percentage</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* Dynamically generate table rows from the array */}
                            {educationData.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.course}</td>
                                    <td>{item.year}</td>
                                    <td>{item.percentage}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    )
}

export default Education
