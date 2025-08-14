const mysql = require('mysql2/promise');
const fs = require('fs').promises;
const path = require('path');
require('dotenv').config();

const setupDatabase = async () => {
  let connection;
  
  try {
    console.log('🔧 Setting up La Promise School database...');
    
    // Create connection without specifying database
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      multipleStatements: true
    });

    console.log('✅ Connected to MySQL server');

    // Read and execute schema file
    const schemaPath = path.join(__dirname, '..', 'config', 'schema.sql');
    const schema = await fs.readFile(schemaPath, 'utf8');
    
    console.log('📄 Executing database schema...');
    await connection.execute(schema);
    
    console.log('✅ Database schema created successfully!');
    console.log('📊 Tables created:');
    console.log('   - users (authentication)');
    console.log('   - teachers (teacher profiles)');
    console.log('   - students (student records)');
    console.log('   - courses (academic courses)');
    console.log('   - announcements (school announcements)');
    console.log('   - contact_messages (contact form submissions)');
    console.log('   - gallery (photo gallery)');
    console.log('   - applications (student applications) ⭐ NEW');
    console.log('');
    console.log('🎉 Database setup completed successfully!');
    console.log('💡 You can now run the seeder to add sample data:');
    console.log('   npm run seed');

  } catch (error) {
    console.error('❌ Error setting up database:', error);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
};

// Run setup if called directly
if (require.main === module) {
  setupDatabase().then(() => {
    process.exit(0);
  });
}

module.exports = { setupDatabase };
