const mongoose = require('mongoose');
const dns = require('dns');

// Use Google DNS
dns.setServers([
  '8.8.8.8',
  '8.8.4.4'
]);

// Force IPv4
dns.setDefaultResultOrder('ipv4first');

const connectDB = async () => {

    try {

        await mongoose.connect(
            process.env.MONGODB_URI
        );

        console.log('MongoDB Connected');

    } catch (error) {

        console.log(error);
        process.exit(1);
    }
};

module.exports = connectDB;