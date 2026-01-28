// --- MOCK DATA ---
const students = [
    { id: 'STU2401', name: 'Lahari durga', course: 'Computer Science', year: '3rd', status: 'Active' },
    { id: 'STU2402', name: 'Ishita Sharma', course: 'Electronics', year: '2nd', status: 'Active' },
    { id: 'STU2403', name: 'Rohan Gupta', course: 'Mechanical', year: '4th', status: 'Inactive' },
    { id: 'STU2404', name: 'Priya Reddy', course: 'Data Science', year: '1st', status: 'Active' },
    { id: 'STU2405', name: 'Vikram Singh', course: 'Civil Eng.', year: '2nd', status: 'Active' },
    { id: 'STU2406', name: 'Ananya Iyer', course: 'Computer Science', year: '3rd', status: 'Active' },
    { id: 'STU2407', name: 'Karthik Nair', course: 'Electrical', year: '4th', status: 'Active' },
    { id: 'STU2408', name: 'Neha Malhotra', course: 'Biotech', year: '1st', status: 'Inactive' }
];

const faculty = [
    { id: 'FAC101', name: 'Dr. Rajesh Kumar', dept: 'Computer Science', position: 'HOD' },
    { id: 'FAC102', name: 'Prof. Anita Desai', dept: 'Electronics', position: 'Assistant Prof' },
    { id: 'FAC103', name: 'Dr. Suresh Menon', dept: 'Mechanical', position: 'Professor' },
    { id: 'FAC104', name: 'Mrs. Meera Kapoor', dept: 'Mathematics', position: 'Lecturer' },
    { id: 'FAC105', name: 'Dr. John Mathew', dept: 'Physics', position: 'Associate Prof' }
];

const marks = [
    { subject: 'Data Structures', code: 'CS301', score: 88, grade: 'A' },
    { subject: 'Database Mgmt', code: 'CS302', score: 94, grade: 'O' },
    { subject: 'Digital Logic', code: 'EC201', score: 72, grade: 'B+' },
    { subject: 'Thermodynamics', code: 'ME401', score: 65, grade: 'B' },
    { subject: 'Linear Algebra', code: 'MA102', score: 81, grade: 'A' }
];

// --- APP LOGIC ---
document.addEventListener('DOMContentLoaded', () => {
    // Navigation Logic
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all
            navItems.forEach(nav => nav.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));

            // Add active class to clicked
            item.classList.add('active');

            // Show corresponding section
            const targetId = item.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // Render Logic
    renderStudents();
    renderFaculty();
    renderMarks();
});

function renderStudents() {
    const tbody = document.getElementById('students-body');
    if (!tbody) return;

    tbody.innerHTML = students.map(student => `
        <tr>
            <td>#${student.id}</td>
            <td>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <div style="width: 32px; height: 32px; background: rgba(255,255,255,0.1); border-radius: 50%;"></div>
                    ${student.name}
                </div>
            </td>
            <td>${student.course}</td>
            <td>${student.year}</td>
            <td><span class="status-badge ${student.status === 'Active' ? 'status-active' : 'status-inactive'}">${student.status}</span></td>
            <td>
                <button class="action-btn"><i class="fas fa-edit"></i></button>
            </td>
        </tr>
    `).join('');
}

function renderFaculty() {
    const tbody = document.getElementById('faculty-body');
    if (!tbody) return;

    tbody.innerHTML = faculty.map(f => `
        <tr>
            <td>#${f.id}</td>
            <td>${f.name}</td>
            <td>${f.dept}</td>
            <td>${f.position}</td>
            <td><button class="action-btn"><i class="fas fa-envelope"></i></button></td>
        </tr>
    `).join('');
}

function renderMarks() {
    const tbody = document.getElementById('marks-body');
    if (!tbody) return;

    tbody.innerHTML = marks.map(m => `
        <tr>
            <td>${m.code}</td>
            <td>${m.subject}</td>
            <td>${m.score}%</td>
            <td><span style="color: var(--primary-accent); font-weight: bold;">${m.grade}</span></td>
        </tr>
    `).join('');
}
