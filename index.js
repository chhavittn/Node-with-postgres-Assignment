const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "students_db",
  password: "kashyap123",
  port: 5432,
});

async function createStudent(name, age, grade) {
  try {
    if (!name || !age || !grade) {
      throw new Error("All fields are required");
    }

    const result = await pool.query(
      "INSERT INTO students (name, age, grade) VALUES ($1, $2, $3) RETURNING *",
      [name, age, grade]
    );

    return result.rows[0];
  } catch (error) {
    console.error("CREATE ERROR:", error.message);
  }
}

async function getAllStudents() {
  try {
    const result = await pool.query("SELECT * FROM students");
    return result.rows;
  } catch (error) {
    console.error("READ ERROR:", error.message);
  }
}

async function updateStudentGrade(id, grade) {
  try {
    if (!id || !grade) {
      throw new Error("ID and grade required");
    }

    const result = await pool.query(
      "UPDATE students SET grade=$1 WHERE id=$2 RETURNING *",
      [grade, id]
    );

    if (result.rows.length === 0) {
      console.log("Student not found");
      return null;
    }

    return result.rows[0];
  } catch (error) {
    console.error("UPDATE ERROR:", error.message);
  }
}

async function deleteStudent(id) {
  try {
    const result = await pool.query(
      "DELETE FROM students WHERE id=$1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      console.log("Student not found");
      return null;
    }

    return result.rows[0];
  } catch (error) {
    console.error("DELETE ERROR:", error.message);
  }
}

async function searchStudentsByName(name) {
  try {
    const result = await pool.query(
      "SELECT * FROM students WHERE name ILIKE $1",
      [`%${name}%`]
    );

    return result.rows;
  } catch (error) {
    console.error("SEARCH ERROR:", error.message);
  }
}

async function showdata() {
  try {
    const student = await createStudent("Chhavi", 22, "A");
    console.log(student);

    const students = await getAllStudents();
    console.log(students);

    if (student) {
      const updated = await updateStudentGrade(student.id, "A+");
      console.log(updated);
    }

    const search = await searchStudentsByName("Chhavi");
    console.log(search);

    if (student) {
      const deleted = await deleteStudent(student.id);
      console.log(deleted);
    }
  } catch (error) {
    console.error("ERROR:", error.message);
  } finally {
    await pool.end();
  }
}

showdata();