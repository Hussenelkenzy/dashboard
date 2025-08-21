const mysql = require('mysql2/promise');

async function connectDB() {
  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'full stack project'
    });
    console.log('✅ تم الاتصال بقاعدة البيانات بنجاح!');
    return connection;
  } catch (err) {
    console.error('❌ خطأ في الاتصال بقاعدة البيانات:', err);
  }
}

module.exports = connectDB;
