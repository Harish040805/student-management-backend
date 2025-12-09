-- db/migrations.sql

-- Users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(10) NOT NULL CHECK (role IN ('admin','staff','student')),
    employee_id VARCHAR(50),
    student_id VARCHAR(50),
    designation VARCHAR(50),
    section VARCHAR(50),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Sections table
CREATE TABLE sections (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL
);

-- Subjects table
CREATE TABLE subjects (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(20) NOT NULL
);

-- Staff_Subjects table
CREATE TABLE staff_subjects (
    id SERIAL PRIMARY KEY,
    staff_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    subject_id INTEGER REFERENCES subjects(id) ON DELETE CASCADE,
    section_id INTEGER REFERENCES sections(id) ON DELETE CASCADE
);

-- Students table
CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    roll_no VARCHAR(20) NOT NULL,
    section_id INTEGER REFERENCES sections(id),
    admission_year INTEGER NOT NULL
);

-- Attendance table
CREATE TABLE attendance (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    status VARCHAR(10) NOT NULL CHECK (status IN ('Present','Absent','OnDuty')),
    marked_by_staff_id INTEGER REFERENCES users(id),
    UNIQUE(student_id, date)
);

-- Assignments table
CREATE TABLE assignments (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    subject_id INTEGER REFERENCES subjects(id),
    section_id INTEGER REFERENCES sections(id),
    due_date DATE NOT NULL
);

-- Assignment Submissions table
CREATE TABLE assignment_submissions (
    assignment_id INTEGER REFERENCES assignments(id) ON DELETE CASCADE,
    student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
    submitted BOOLEAN DEFAULT FALSE,
    marks INTEGER,
    marked_by_staff_id INTEGER REFERENCES users(id),
    marked_at TIMESTAMP,
    PRIMARY KEY (assignment_id, student_id)
);

-- IA Marks table
CREATE TABLE ia_marks (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
    subject_id INTEGER REFERENCES subjects(id),
    ia_number INTEGER NOT NULL CHECK (ia_number IN (1,2)),
    marks INTEGER
);

-- No-Due Forms table
CREATE TABLE no_due_forms (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
    last_date DATE NOT NULL,
    remarks TEXT,
    created_by_staff_id INTEGER REFERENCES users(id)
);
