import React from 'react';
import "./Team.css";

function Team() {
    return (
        <div className="container">
            <div className="row px-5 mx-5 p-md-4">
                <h2 className='fs-3 text-muted text-center py-5'>Team</h2>
                <div className="col-lg col-md-4 col-sm-12 p-md-3 py-4 text-center">
                    <img src="images/Nikhil.jpg" alt="Nikhil Kamath" className='rounded-circle imageTeam' />
                    <h5 className='mt-3'>Nikhil Kamath</h5>
                    <p className='text-muted fw-lighter fw-lighter'>Co-founder & CFO</p>
                </div>
                <div className="col-lg col-md-4 col-sm-12 p-md-3 py-4 text-center">
                    <img src="images/Kailash.jpg" alt="Nithin Kamath" className='rounded-circle imageTeam' />
                    <h5 className='mt-3 fs-6'>Dr. Kailash Nadh</h5>
                    <p className='text-muted fs-6 fw-lighter'>CTO</p>
                </div>
                <div className="col-lg col-md-4 col-sm-12 p-md-3 py-4 text-center">
                    <img src="images/Venu.jpg" alt="Nithin Kamath" className='rounded-circle imageTeam' />
                    <h5 className='mt-3 fs-6'>Venu Madhav</h5>
                    <p className='text-muted fs-6 fw-lighter'>COO</p>
                </div>
            </div>
            <div className="row px-5 mx-5 py-3">
                <div className="col-lg col-md-4 col-sm-12 p-md-3 py-4 text-center">
                    <img src="images/Hanan.jpg" alt="Nikhil Kamath" className='rounded-circle imageTeam' />
                    <h5 className='mt-3 fs-6'>Hanan Delvi</h5>
                    <p className='text-muted fs-6 fw-lighter'>CCO</p>
                </div>
                <div className="col-lg col-md-4 col-sm-12 p-md-3 py-4 text-center">
                    <img src="images/Seema.jpg" alt="Nithin Kamath" className='rounded-circle imageTeam' />
                    <h5 className='mt-3 fs-6'>Seema Patil</h5>
                    <p className='text-muted fs-6 fw-lighter'>Director</p>
                </div>
                <div className="col-lg col-md-4 col-sm-12 p-md-3 py-4 text-center">
                    <img src="images/karthik.jpg" alt="Nithin Kamath" className='rounded-circle imageTeam' />
                    <h5 className='mt-3 fs-6'>Karthik Rangappa</h5>
                    <p className='text-muted fs-6 fw-lighter'>Chief of Education</p>
                </div>
            </div>
            <div className="row px-5 mx-5 py-3">
                <div className="col-lg-4 col-md-4 col-sm-12 p-md-3 py-4 text-center">
                    <img src="images/Austin.jpg" alt="Nikhil Kamath" className='rounded-circle imageTeam' />
                    <h5 className='mt-3 fs-6'>Austin Prakesh</h5>
                    <p className='text-muted fs-6 fw-lighter'>Director Strategy</p>
                </div>
            </div>
        </div>
    );
}

export default Team;