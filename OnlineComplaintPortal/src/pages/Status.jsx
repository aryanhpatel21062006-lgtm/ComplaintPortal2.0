import React from 'react';
import Navbar from '../components/Navbar';

const Status = () => {
    return (
        <>
            <Navbar />
            <div className="container">
                <div className="form-box">
                    <h1>Check Complaint Status</h1>
                    <p className="subtitle">Enter your complaint ID to check status</p>

                    <form onSubmit={(e) => e.preventDefault()}>
                        <div className="form-group">
                            <label htmlFor="complaint-id">Complaint ID</label>
                            <input type="text" id="complaint-id" placeholder="Enter complaint ID (e.g., C001234)" required />
                        </div>

                        <button type="submit" className="btn">Search</button>
                    </form>
                </div>
            </div>
        </>
    );
};

export default Status;
