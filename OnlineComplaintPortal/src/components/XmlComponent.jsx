import React, { useState, useEffect } from 'react';

const XmlComponent = () => {
    const [data, setData] = useState(null);

    useEffect(() => {
        fetch('/src/data/Announcement.xml')
            .then(response => response.text())
            .then(xmlString => {
                const parser = new DOMParser();
                const xmlDoc = parser.parseFromString(xmlString, "text/xml");
                const title = xmlDoc.getElementsByTagName("title")[0]?.childNodes[0]?.nodeValue;
                const content = xmlDoc.getElementsByTagName("content")[0]?.childNodes[0]?.nodeValue;
                const date = xmlDoc.getElementsByTagName("date")[0]?.childNodes[0]?.nodeValue;
                setData({ title, content, date });
            })
            .catch(error => console.error('Error fetching XML:', error));
    }, []);

    if (!data) return <p>Loading announcement...</p>;

    return (
        <div className="status-card" style={{ borderLeftColor: '#ff9800', marginTop: '20px' }}>
            <div className="status-header">
                <h3 style={{ color: '#ff9800' }}>{data.title}</h3>
                <span className="badge pending">Important</span>
            </div>
            <p>{data.content}</p>
            <p><strong>Date:</strong> {data.date}</p>
        </div>
    );
};

export default XmlComponent;
