import * as SQLite from 'expo-sqlite';

const dbPromise = SQLite.openDatabaseAsync('StudentApp.db');

export async function initDatabase() {
  const db = await dbPromise;

  await db.execAsync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS classes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      class_id INTEGER NOT NULL,
      code TEXT NOT NULL UNIQUE,
      fullname TEXT NOT NULL,
      email TEXT,
      phone TEXT,
      score REAL NOT NULL,
      FOREIGN KEY (class_id) REFERENCES classes(id)
        ON DELETE CASCADE
    );
  `);

  const result = await db.getFirstAsync(
    'SELECT COUNT(*) AS total FROM classes'
  );

  if (result.total === 0) {
    const names = ['Công nghệ thông tin', 'Thiết kế đồ họa', 'Quản trị mạng'];

    for (const name of names) {
      await db.runAsync(
        'INSERT INTO classes (name) VALUES (?)',
        [name]
      );
    }

    const classes = await db.getAllAsync('SELECT id FROM classes');

    const sampleStudents = [
      ['SV001', 'Nguyễn Văn An', 'an@gmail.com', '0901000001', 8.5],
      ['SV002', 'Trần Thị Bình', 'binh@gmail.com', '0901000002', 7.5],
      ['SV003', 'Lê Văn Cường', 'cuong@gmail.com', '0901000003', 9],
      ['SV004', 'Phạm Thị Dung', 'dung@gmail.com', '0901000004', 6.5],
      ['SV005', 'Hoàng Văn Em', 'em@gmail.com', '0901000005', 8],
      ['SV006', 'Đỗ Thị Hoa', 'hoa@gmail.com', '0901000006', 7],
      ['SV007', 'Vũ Văn Hùng', 'hung@gmail.com', '0901000007', 8.5],
      ['SV008', 'Bùi Thị Lan', 'lan@gmail.com', '0901000008', 9],
      ['SV009', 'Ngô Văn Minh', 'minh@gmail.com', '0901000009', 6],
      ['SV010', 'Đặng Thị Nga', 'nga@gmail.com', '0901000010', 7.5],
      ['SV011', 'Nguyễn Văn Phúc', 'phuc@gmail.com', '0901000011', 8],
      ['SV012', 'Trần Thị Quyên', 'quyen@gmail.com', '0901000012', 9.5],
      ['SV013', 'Lê Văn Sơn', 'son@gmail.com', '0901000013', 7],
      ['SV014', 'Phạm Thị Trang', 'trang@gmail.com', '0901000014', 8.5],
      ['SV015', 'Hoàng Văn Tuấn', 'tuan@gmail.com', '0901000015', 6.5],
      ['SV016', 'Đỗ Thị Uyên', 'uyen@gmail.com', '0901000016', 9],
      ['SV017', 'Vũ Văn Việt', 'viet@gmail.com', '0901000017', 7.5],
      ['SV018', 'Bùi Thị Xuân', 'xuan@gmail.com', '0901000018', 8],
      ['SV019', 'Ngô Văn Yên', 'yen@gmail.com', '0901000019', 6],
      ['SV020', 'Đặng Thị Ánh', 'anh@gmail.com', '0901000020', 9]
    ];

    for (let i = 0; i < sampleStudents.length; i++) {
      const classId = classes[i % classes.length].id;
      const s = sampleStudents[i];

      await db.runAsync(
        `INSERT INTO students
        (class_id, code, fullname, email, phone, score)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [classId, ...s]
      );
    }
  }
}

export async function getClasses() {
  const db = await dbPromise;
  return db.getAllAsync(`
    SELECT c.*, COUNT(s.id) AS student_count,
    ROUND(AVG(s.score), 2) AS average_score
    FROM classes c
    LEFT JOIN students s ON c.id = s.class_id
    GROUP BY c.id
    ORDER BY c.id
  `);
}

export async function addClass(name) {
  const db = await dbPromise;
  return db.runAsync(
    'INSERT INTO classes (name) VALUES (?)',
    [name.trim()]
  );
}

export async function deleteClass(id) {
  const db = await dbPromise;
  return db.runAsync('DELETE FROM classes WHERE id = ?', [id]);
}

export async function getStudents(search = '', classId = 'all', sort = 'name') {
  const db = await dbPromise;

  const orderBy = sort === 'score'
    ? 'score DESC'
    : 'fullname COLLATE NOCASE ASC';

  if (classId === 'all') {
    return db.getAllAsync(
      `SELECT students.*, classes.name AS class_name
       FROM students
       JOIN classes ON students.class_id = classes.id
       WHERE code LIKE ? OR fullname LIKE ?
       ORDER BY ${orderBy}`,
      [`%${search}%`, `%${search}%`]
    );
  }

  return db.getAllAsync(
    `SELECT students.*, classes.name AS class_name
     FROM students
     JOIN classes ON students.class_id = classes.id
     WHERE (code LIKE ? OR fullname LIKE ?) AND class_id = ?
     ORDER BY ${orderBy}`,
    [`%${search}%`, `%${search}%`, Number(classId)]
  );
}

export async function addStudent(student) {
  const db = await dbPromise;

  return db.runAsync(
    `INSERT INTO students
     (class_id, code, fullname, email, phone, score)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      Number(student.class_id),
      student.code.trim(),
      student.fullname.trim(),
      student.email.trim(),
      student.phone.trim(),
      Number(student.score)
    ]
  );
}

export async function updateStudent(id, student) {
  const db = await dbPromise;

  return db.runAsync(
    `UPDATE students
     SET class_id = ?, code = ?, fullname = ?,
         email = ?, phone = ?, score = ?
     WHERE id = ?`,
    [
      Number(student.class_id),
      student.code.trim(),
      student.fullname.trim(),
      student.email.trim(),
      student.phone.trim(),
      Number(student.score),
      id
    ]
  );
}

export async function deleteStudent(id) {
  const db = await dbPromise;
  return db.runAsync('DELETE FROM students WHERE id = ?', [id]);
}
