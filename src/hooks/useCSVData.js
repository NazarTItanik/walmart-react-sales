// hooks/useCSVData.js
import { useState, useEffect } from 'react';
import Papa from 'papaparse';

export const useCSVData = () => {
    const [parsedData, setParsedData] = useState([]);
    const [tableRows, setTableRows] = useState([]);
    const [values, setValues] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        loadCSVFile();
    }, []);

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

    const loadCSVFile = async () => {
        try {
            const response = await fetch('/data/Walmart_Sales.csv');

            if (!response.ok) {
                throw new Error(`File not found: ${response.status}`);
            }

            const csvText = await response.text();

            Papa.parse(csvText, {
                header: true,
                skipEmptyLines: true,
                complete: function (results) {
                    const rowsArray = [];
                    const valuesArray = [];

                    console.log("PORN: ", results.data);

                    results.data.map((d) => {
                        rowsArray.push(Object.keys(d));
                        valuesArray.push(Object.values(d));
                    });

                    setParsedData(results.data);
                    setTableRows(rowsArray[0]);
                    setValues(valuesArray);
                    setLoading(false);
                },
                error: function (error) {
                    setError('Error parsing CSV: ' + error.message);
                    setLoading(false);
                }
            });

        } catch (error) {
            setError('Error loading file: ' + error.message);
            setLoading(false);
        }
    };

    return {
        parsedData,
        tableRows,
        values,
        loading,
        error,
        parseDate,
        sortDataByDate
    };
};