-- seed/seed.sql

-- Insert admin user
INSERT INTO users (name, email, password_hash, role, employee_id)
VALUES ('Admin User', 'admin@example.com', 'TODO_HASH_PASSWORD', 'admin', 'EMP001');

-- Insert staff user
INSERT INTO users (name, email, password_hash, role, employee_id, designation)
VALUES ('Staff User', 'staff@example.com', 'TODO_HASH_PASSWORD', 'staff', 'EMP002', 'Teacher');

-- Insert student user
INSERT INTO users (name, email, password_hash, role, student_id)
VALUES ('Student User', 'student@example.com', 'TODO_HASH_PASSWORD', 'student', 'STU001');

-- Insert sections
INSERT INTO sections (name) VALUES ('Section A'), ('Section B');

-- Insert subjects
INSERT INTO subjects (name, code) VALUES ('Mathematics', 'MATH101'), ('Physics', 'PHYS101');

-- Insert students table entry
INSERT INTO students (user_id, roll_no, section_id, admission_year)
VALUES (3, 'R001', 1, 2025);

-- Assign subject to staff
INSERT INTO staff_subjects (staff_id, subject_id, section_id)
VALUES (2, 1, 1), (2, 2, 1);

-- Sample attendance
INSERT INTO attendance (student_id, date, status, marked_by_staff_id)
VALUES (1, '2025-12-08', 'Present', 2);

-- Sample assignment
INSERT INTO assignments (title, subject_id, section_id, due_date)
VALUES ('Assignment 1', 1, 1, '2025-12-15');

-- Sample assignment submission
INSERT INTO assignment_submissions (assignment_id, student_id, submitted, marks, marked_by_staff_id, marked_at)
VALUES (1, 1, TRUE, 90, 2, NOW());

-- Sample IA marks
INSERT INTO ia_marks (student_id, subject_id, ia_number, marks)
VALUES (1, 1, 1, 85), (1, 2, 1, 88);

-- Sample No-Due form
INSERT INTO no_due_forms (student_id, last_date, remarks, created_by_staff_id)
VALUES (1, '2025-12-31', 'Library fine cleared', 2);
