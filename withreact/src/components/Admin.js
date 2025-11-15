import React, { useState, useEffect } from 'react'
import './Admin.css'
function Admin() {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    async function getData() {
        try {
            setLoading(true)
            const response = await fetch('http://localhost:3000/received')
            if (!response.ok) {
                throw new Error('Failed to fetch data')
            }
            const received = await response.json()
            setData(received.data || [])
        } catch(err) {
            console.log('got the error', err)
            setError('Failed to load data')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getData()
    }, [])

    const handleRefresh = () => {
        getData()
    }


    if (loading) {
        return (
            <div className="admin-container">
                <div className="loading">Loading data...</div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="admin-container">
                <div className="error">{error}</div>
                <button onClick={handleRefresh} className="refresh-btn">Try Again</button>
            </div>
        )
    }

    return (
        <div className="admin-container">
            <div className="admin-header">
                <h1>Form Submissions</h1>
                <div className="header-actions">
                    <span className="count">Total: {data.length}</span>
                    <button onClick={handleRefresh} className="refresh-btn">
                        Refresh
                    </button>
                </div>
            </div>

            {data.length === 0 ? (
                <div className="no-data">No form submissions yet</div>
            ) : (
                <div className="data-grid">
                    {data.map((item, index) => (
                        <div key={item._id || index} className="data-card">
                            <div className="card-header">
                                <h3>{item.name || 'No Name'}</h3>
                                
                            </div>
                            
                            <div className="card-content">
                                <div className="field">
                                    <strong>Email:</strong>
                                    <span>{item.email || 'No Email'}</span>
                                </div>
                                
                                <div className="field">
                                    <strong>Message:</strong>
                                    <p className="message">{item.message || 'No Message'}</p>
                                </div>
                                
                                <div className="field">
                                    <strong>Date:</strong>
                                    <span className="date">{item.date || 'No Date'}</span>
                                </div>
                                
                                {item._id && (
                                    <div className="field">
                                        <strong>ID:</strong>
                                        <span className="id">{item._id}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Admin