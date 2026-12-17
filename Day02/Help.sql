-- login to the mysql
-- mysql -u root -p

-- display all the existing databases
SHOW DATABASES;

-- to start using a database
USE foodorder_db;

-- display all tables
 SHOW TABLES;

-- to remove any database
DROP DATABASE dkte_db;

-- CREATE Your database
CREATE DATABASE dkte_db;

-- use the database dkte_db
USE dkte_db;

-- create a simple table called as student(rollno,name,email,city)
CREATE TABLE students(
    rollno INT,
    name VARCHAR(20),
    email VARCHAR(50),
    city VARCHAR(15)
);

-- CRUD OPerations on students table
-- SELECT (DQL)
SELECT * FROM students;

-- INSERT (DML)
INSERT INTO students(rollno, name,email, city) VALUES(1,"Anil","anil@gmail.com","mumbai");
INSERT INTO students(rollno, name,email, city) VALUES(2,"Mukesh","mukesh@gmail.com","pune");

-- UPDATE (DML)
UPDATE students SET city="mumbai" WHERE rollno = 2; 
UPDATE students SET city="pune" WHERE rollno = 1; 

-- DELETE (DML)

DELETE FROM students WHERE rollno=1;

-- Create a table products
CREATE TABLE products(
    pid INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(20),
    price DECIMAL(7,2)
);

INSERT INTO products(name,price) VALUES("Pen",20);
INSERT INTO products(name,price) VALUES("Pencil",5);
INSERT INTO products(name,price) VALUES("Book",50);

-- using source command add some dummy records from classwork-db.sql
CREATE DATABASE dkte_classwork_db;
USE dkte_classwork_db;
SOURCE <path to the .sql file>

-- DQL OPERATIONS
-- display all employees
SELECT * FROM emp;

-- Projection
-- display only the empno, ename and sal
SELECT empno,ename,sal FROM emp;

-- computed columns
-- display empno, ename, sal and tax(10% of salary)
SELECT empno,ename,sal,sal*0.1 FROM emp;
SELECT empno,ename,sal,sal*0.1 AS tax FROM emp;

-- ORDER BY
-- display all the emps in asc order of their names
SELECT empno,ename,sal FROM emp;
SELECT empno,ename,sal FROM emp ORDER BY ename;

-- display all emps in desc order of salary
SELECT empno,ename,sal FROM emp ORDER BY sal;
SELECT empno,ename,sal FROM emp ORDER BY sal DESC;

-- LIMIT
-- display only first 5 employees
SELECT * FROM emp LIMIT 5;

-- skip first 3 and display next 5 employees
SELECT * FROM emp LIMIT 3,5;

-- display emp with highest salary
SELECT * FROM emp ORDER BY sal DESC;
SELECT * FROM emp ORDER BY sal DESC LIMIT 1;

-- display emp with second highest salary
SELECT * FROM emp ORDER BY sal DESC LIMIT 1,1;

-- Conditions
-- display all emps working as manager
SELECT * FROM emp WHERE job = "MANAGER";

-- display all the clerks from dept 20
SELECT * FROM emp WHERE job="CLERK" AND deptno=20;

-- perform login for the user table with infortaion of email and password

-- display empno,ename,sal,job,dname,dloc
SELECT empno,ename,sal,job FROM emp;
SELECT dname,loc FROM dept;

SELECT empno,ename,sal,job, dname,loc FROM emp
INNER JOIN dept ON emp.deptno = dept.deptno;

-- in the above query also show the deptno
SELECT empno,ename,sal,job,dept.deptno,dname,loc FROM emp
INNER JOIN dept ON emp.deptno = dept.deptno;

SELECT e.empno,e.ename,e.sal,e.job,d.deptno,d.dname,d.loc FROM emp e
INNER JOIN dept d ON e.deptno = d.deptno;

-- display ename,sal,job,deptno,dname for all employees working as CLERK
SELECT e.ename,e.sal,e.job,d.deptno,d.dname FROM emp e 
INNER JOIN dept d ON e.deptno = d.deptno WHERE e.job = "CLERK"


-- display ename,sal,job,deptno,dname for all employees sorted on deptno
SELECT e.ename,e.sal,e.job,d.deptno,d.dname FROM emp e 
INNER JOIN dept d ON e.deptno = d.deptno ORDER BY e.deptno;