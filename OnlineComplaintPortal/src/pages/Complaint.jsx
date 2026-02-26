import React from 'react';
import Navbar from '../components/Navbar';

const Complaint = () => {
    return (
        <>
            <Navbar />
            <div className="container">
                <div className="form-box">
                    <h1>File a Complaint</h1>
                    <p className="subtitle">Report road or infrastructure issues</p>

                    <form onSubmit={(e) => e.preventDefault()}>
                        <div className="form-group">
                            <label htmlFor="complaint-type">Type of Issue</label>
                            <select id="complaint-type" required>
                                <option value="">Select One</option>
                                <option value="pothole">Pothole</option>
                                <option value="broken-road">Broken Road</option>
                                <option value="drainage">Drainage Problem</option>
                                <option value="traffic-light">Traffic Light Issue</option>
                                <option value="streetlight">Street Light Broken</option>
                                <option value="sidewalk">Broken Sidewalk</option>
                                <option value="other">Other</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="location">Location</label>
                            <input type="text" id="location" placeholder="Enter street name or area" required />
                        </div>

                        <div className="form-group">
                            <label htmlFor="city">City</label>
                            <input type="text" id="city" placeholder="Enter city name" required />
                        </div>

                        <div className="form-group">
                            <label htmlFor="description">Description</label>
                            <textarea id="description" placeholder="Describe the problem in detail" required></textarea>
                        </div>

                        <div className="form-group">
                            <label htmlFor="date">Date of Issue</label>
                            <input type="date" id="date" required />
                        </div>

                        <button type="submit" className="btn">Submit Complaint</button>
                    </form>
                </div>
            </div>
        </>
    );
};

export default Complaint;
