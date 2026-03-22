// Filename - pages/about.js
import React from "react";
import { useCSVData } from '../hooks/useCSVData';

const parseDate = (dateStr) => {
    const parts = dateStr.split('-');
    if (parts.length === 3) {
        return new Date(parts[2], parts[1] - 1, parts[0]);
    }
    return new Date(dateStr);
};


const Dashboard = () => {
    const { parsedData, tableRows, values, loading, error } = useCSVData();
    return (
        <div className="mt-4">
            <h3 className="text-center text-white mb-3">Data Preview (Sorted by Date, First 30 rows)</h3>
            <div className="table-responsive" style={{
                maxWidth: '90%',
                margin: '0 auto',
                maxHeight: '500px',
                overflowY: 'auto'
            }}>
                <table className="table table-striped table-bordered">
                    <thead className="table-dark">
                        <tr>
                            {tableRows.map((rows, index) => {
                                return <th key={index}>{rows}</th>;
                            })}
                        </tr>
                    </thead>
                    <tbody>
                        {(() => {
                            const sortedValues = [...values].sort((a, b) => {
                                const dateA = parseDate(a[tableRows.indexOf('Date')]);
                                const dateB = parseDate(b[tableRows.indexOf('Date')]);
                                return dateA - dateB;
                            });
                            return sortedValues.slice(0, 30).map((value, index) => {
                                return (
                                    <tr key={index}>
                                        {value.map((val, i) => {
                                            return <td key={i}>{val}</td>;
                                        })}
                                    </tr>
                                );
                            });
                        })()}
                    </tbody>
                </table>
                {values.length > 10 && (
                    <p className="text-muted">Showing first 10 rows of {values.length} total records (sorted by date)</p>
                )}
            </div>
        </div>
    );
};

export default Dashboard;