const fs = require('fs');
const path = require('path');
const pool = require('../config/database');

async function setupDatabase() {
  console.log('🔧 Setting up database...\n');

  try {
    // Read and execute schema
    console.log('📋 Creating tables...');
    const schemaPath = path.join(__dirname, '../../../database/schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    await pool.query(schema);
    console.log('✅ Tables created successfully!\n');

    // Read and execute seed data
    console.log('🌱 Seeding initial data...');
    const seedPath = path.join(__dirname, '../../../database/seed.sql');
    const seed = fs.readFileSync(seedPath, 'utf8');
    await pool.query(seed);
    console.log('✅ Data seeded successfully!\n');

    // Verify data
    const result = await pool.query('SELECT COUNT(*) FROM menu_items');
    console.log(`📊 Total menu items: ${result.rows[0].count}`);

    console.log('\n🎉 Database setup completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error setting up database:', error.message);
    process.exit(1);
  }
}

setupDatabase();
