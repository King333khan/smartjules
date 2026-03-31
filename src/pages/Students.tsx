import React, { useState, useEffect } from 'react';

const Students: React.FC = () => {
    const [students, setStudents] = useState<any[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [studentsPerPage] = useState(10);

    useEffect(() => {
        // Assume fetchStudents is a function that fetches student data
        const fetchStudents = async () => {
            const response = await fetch('/api/students');
            const data = await response.json();
            setStudents(data);
        };

        fetchStudents();
    }, []);

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const indexOfLastStudent = currentPage * studentsPerPage;
    const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;
    const currentStudents = filteredStudents.slice(indexOfFirstStudent, indexOfLastStudent);

    const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

    return (
        <div>
            <h2>Student Management</h2>
            <input
                type="text"
                placeholder="Search by name..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
            />
            <ul>
                {currentStudents.map(student => (
                    <li key={student.id}>{student.name}</li>
                ))}
            </ul>
            <div>
                {Array.from({ length: Math.ceil(filteredStudents.length / studentsPerPage) }, (_, i) => (
                    <button key={i} onClick={() => paginate(i + 1)}>
                        {i + 1}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default Students;