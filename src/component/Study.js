import React from 'react'

function Study() {
    return (
        <div>
            <section id="skills" className="container">
                <h2 className="text-center mb-6">My Skills</h2>
                <hr />
                <div className="row">
                    {/* Soft Skills Column */}
                    <div className="col-md-6">
                        <div className="card shadow-sm mb-10">
                            <div className="card-body bg-info">
                                <h5 className="card-title text-black text-center">Soft Skills</h5>
                                <ul className="list-group list-group-flush shadow rounded">
                                    <li className="list-group-item text-center">Quick learner</li>
                                    <li className="list-group-item text-center">Self motivated</li>
                                    <li className="list-group-item text-center">Team player</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="card shadow-sm mb-10">
                            <div className="card-body bg-info">
                                <h5 className="card-title text-black text-center">Technical Skills</h5>
                                <ul className="list-group list-group-flush shadow rounded">
                                    <li className="list-group-item text-center">HTML</li>
                                    <li className="list-group-item text-center">CSS</li>
                                    <li className="list-group-item text-center">JavaScript</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Study
