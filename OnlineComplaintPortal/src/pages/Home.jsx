import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import XmlComponent from '../components/XmlComponent';

const Home = () => {
    return (
        <>
            <Navbar />
            <div className="container">
                <div className="home-content">
                    <h1>Welcome to Road Complaint System</h1>
                    <p>Report issues with roads and infrastructure in your area</p>

                    <div className="features">
                        <div className="feature-card">
                            <h3>Report Issues</h3>
                            <p>Submit complaints about potholes, broken roads, drainage problems, and more</p>
                            <Link to="/complaint" className="btn-link">File Complaint</Link>
                        </div>

                        <div className="feature-card">
                            <h3>Track Status</h3>
                            <p>Check the status of your submitted complaints and get updates</p>
                            <Link to="/status" className="btn-link">Check Status</Link>
                        </div>
                    </div>

                    <XmlComponent />
                </div>
            </div>
        </>
    );
};

export default Home;
