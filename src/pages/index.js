// Filename - pages/index.js
import React from "react";
import { useState, useEffect } from 'react';
import './index.css';
import 'bootstrap/dist/css/bootstrap.css';
import Papa from 'papaparse';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Line } from "react-chartjs-2";

import { useCSVData } from '../hooks/useCSVData';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

function Home() {
    const { parsedData, tableRows, values, loading, error } = useCSVData();

    // State для графика
    const [chartData, setChartData] = useState(null); // ✅ Добавлено
    // New state for statistics
    const [statistics, setStatistics] = useState({
        totalWeeklySales: 0,
        highestUnemployment: {
            rate: 0,
            store: '',
            date: ''
        },
        averageCPI: 0
    });

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Walmart Weekly Sales Over Time (2010-2012)',
            },
        },
        scales: {
            x: {
                title: {
                    display: true,
                    text: 'Date'
                },
                ticks: {
                    maxRotation: 45,
                    minRotation: 45,
                    autoSkip: true,
                    maxTicksLimit: 15,
                }
            },
            y: {
                title: {
                    display: true,
                    text: 'Weekly Sales ($)'
                },

            },
        }
    };


    // Функция для парсинга даты из формата DD-MM-YYYY
    const parseDate = (dateStr) => {
        const parts = dateStr.split('-');
        if (parts.length === 3) {
            return new Date(parts[2], parts[1] - 1, parts[0]);
        }
        return new Date(dateStr);
    };

    const sortDataByDate = (data) => {
        return [...data].sort((a, b) => {
            const dateA = parseDate(a.Date);
            const dateB = parseDate(b.Date);
            return dateA - dateB;
        });
    };

    // Function to calculate statistics
    const calculateStatistics = (data) => {
        // Calculate total weekly sales
        const totalSales = data.reduce((sum, item) => {
            return sum + parseFloat(item.Weekly_Sales);
        }, 0);

        let highestUnemployment = {
            rate: 0,
            store: '',
            date: ''
        };

        data.forEach(item => {
            const unemploymentRate = parseFloat(item.Unemployment);
            if (unemploymentRate > highestUnemployment.rate) {
                highestUnemployment = {
                    rate: unemploymentRate,
                    store: item.Store,
                    date: item.Date
                };
            }
        });

        const totalCPI = data.reduce((sum, item) => {
            return sum + parseFloat(item.CPI);
        }, 0);

        const averageCPI = totalCPI / data.length;

        setStatistics({
            totalWeeklySales: totalSales,
            highestUnemployment: highestUnemployment,
            averageCPI: averageCPI
        });
    };
    useEffect(() => {
        console.log('Parsed Data length:', parsedData.length);

        if (parsedData.length > 0) {
            try {
                calculateStatistics(parsedData);
                const sortedData = sortDataByDate(parsedData);

                console.log('First 5 dates after sorting:', sortedData.slice(0, 5).map(item => item.Date));
                console.log('Last 5 dates after sorting:', sortedData.slice(-5).map(item => item.Date));

                console.log(`Filtered data: ${sortedData.length} records from 2010-2012`);


                const step = Math.ceil(sortedData.length / 100);
                const sampledData = step > 1 ? sortedData.filter((_, index) => index % step === 0) : sortedData;

                const dates = sampledData.map(item => item.Date);
                const sales = sampledData.map(item => parseFloat(item.Weekly_Sales));

                console.log(`Displaying ${dates.length} points (sampled from ${sortedData.length} total)`);

                const newChartData = {
                    labels: dates,
                    datasets: [
                        {
                            label: 'Weekly Sales ($)',
                            data: sales,
                            borderColor: 'rgb(75, 192, 192)',
                            backgroundColor: 'rgba(75, 192, 192, 0.2)',
                            borderWidth: 2,
                            pointRadius: 2,
                            pointHoverRadius: 4,
                            tension: 0.1,
                        },
                    ]
                };

                setChartData(newChartData);

                console.log('Chart data prepared with', sales.length, 'records');
            } catch (err) {
                console.error('Error preparing chart data:', err);

            }
        }
    }, [parsedData]);

    const cardStyles = {
        card: {
            border: 'solid 2px #e0e0e0',
            borderRadius: '15px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            transition: 'transform 0.3s ease',
            height: '100%'
        },
        cardHover: {
            transform: 'translateY(-5px)'
        },
        cardTitle: {
            fontSize: '0.9rem',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            color: '#6c757d',
            marginBottom: '0.5rem'
        },
        cardValue: {
            fontSize: '1.8rem',
            fontWeight: 'bold',
            marginBottom: '0.5rem'
        },
        cardSubtext: {
            fontSize: '0.8rem',
            color: '#6c757d'
        }
    };

    return (
        <div className="container mt-4">

            {loading && (
                <div className="text-center mt-4">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <p>Loading sales data...</p>
                </div>
            )}

            {error && (
                <div className="alert alert-danger mt-3">
                    <strong>Error:</strong> {error}
                    <br />
                    <small>Make sure file exists at: public/data/Walmart_Sales.csv</small>
                </div>
            )}

            {!loading && !error && chartData && chartData.datasets && (
                <div className="mb-5">
                    <div className="row">
                        {/* Card 1: Total Weekly Sales */}
                        <div className="col-md-4 mb-3">
                            <div className="card h-100 stat-card" style={cardStyles.card}>
                                <div className="card-body">
                                    <div style={cardStyles.cardTitle}>
                                        <i className="bi bi-cash-stack me-2"></i>
                                        TOTAL WEEKLY SALES
                                    </div>
                                    <div style={cardStyles.cardValue}>
                                        ${statistics.totalWeeklySales.toLocaleString(undefined, {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2
                                        })}
                                    </div>
                                    <div style={cardStyles.cardSubtext}>
                                        Sum of all weekly sales across all stores
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Card 2: Highest Unemployment Rate */}
                        <div className="col-md-4 mb-3">
                            <div className="card h-100 stat-card" style={cardStyles.card}>
                                <div className="card-body">
                                    <div style={cardStyles.cardTitle}>
                                        <i className="bi bi-graph-up me-2"></i>
                                        HIGHEST UNEMPLOYMENT RATE
                                    </div>
                                    <div style={cardStyles.cardValue}>
                                        {statistics.highestUnemployment.rate.toFixed(2)}%
                                    </div>
                                    <div style={cardStyles.cardSubtext}>
                                        Store {statistics.highestUnemployment.store} | Date: {statistics.highestUnemployment.date}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Card 3: Average CPI */}
                        <div className="col-md-4 mb-3">
                            <div className="card h-100 stat-card" style={cardStyles.card}>
                                <div className="card-body">
                                    <div style={cardStyles.cardTitle}>
                                        <i className="bi bi-bar-chart-line me-2"></i>
                                        AVERAGE CPI
                                    </div>
                                    <div style={cardStyles.cardValue}>
                                        {statistics.averageCPI.toFixed(2)}
                                    </div>
                                    <div style={cardStyles.cardSubtext}>
                                        Consumer Price Index (Average)
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="card">
                        <div className="card-body">
                            <Line options={options} data={chartData} />
                        </div>
                    </div>
                </div>
            )}

            {!loading && !error && !chartData && (
                <div className="alert alert-warning mt-3">
                    No data available for chart. Please check your CSV file format.
                </div>
            )}

            {/* Таблица с отсортированными данными для预览
            {!loading && !error && tableRows.length > 0 && (
                <div className="mt-4">
                    <h3>Data Preview (Sorted by Date, First 10 rows)</h3>
                    <div className="table-responsive">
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
                                    // Сортируем значения для таблицы
                                    const sortedValues = [...values].sort((a, b) => {
                                        const dateA = parseDate(a[tableRows.indexOf('Date')]);
                                        const dateB = parseDate(b[tableRows.indexOf('Date')]);
                                        return dateA - dateB;
                                    });
                                    return sortedValues.slice(0, 10).map((value, index) => {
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
            )} */}
        </div>
    );
}

export default Home;