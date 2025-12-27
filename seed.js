const { admin, db } = require('./server/src/config/firebase');

async function seedData() {
  try {
    // Seed clients
    const clients = [
      { name: 'ABC Corporation', email: 'contact@abc.com', phone: '+91 9876543210', address: 'Downtown' },
      { name: 'XYZ Builders', email: 'info@xyz.com', phone: '+91 9876543211', address: 'Uptown' },
      { name: 'Tech Solutions Ltd', email: 'admin@tech.com', phone: '+91 9876543212', address: 'Tech Park' }
    ];

    for (const client of clients) {
      const clientRef = db.ref('clients').push();
      await clientRef.set({
        ...client,
        createdAt: new Date().toISOString()
      });
      console.log('Client added:', client.name);
    }

    // Seed supervisors
    const supervisors = [
      { name: 'Mike Johnson', email: 'mike@company.com', phone: '+91 9876543213', department: 'Operations' },
      { name: 'Sarah Wilson', email: 'sarah@company.com', phone: '+91 9876543214', department: 'Security' },
      { name: 'Robert Brown', email: 'robert@company.com', phone: '+91 9876543215', department: 'Maintenance' },
      { name: 'Emily Davis', email: 'emily@company.com', phone: '+91 9876543216', department: 'Housekeeping' }
    ];

    for (const supervisor of supervisors) {
      const supervisorRef = db.ref('supervisors').push();
      await supervisorRef.set({
        ...supervisor,
        createdAt: new Date().toISOString()
      });
      console.log('Supervisor added:', supervisor.name);
    }

    console.log('Data seeding completed successfully!');
  } catch (error) {
    console.error('Error seeding data:', error);
  }
}

seedData();