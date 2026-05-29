const User = require('../models/User');
const bcrypt = require('bcryptjs');


// REGISTER API
const registerUser = async (req, res) => {

    try {

        const {
            userId,
            password,
            role
        } = req.body;

        // Check Existing User
        const existingUser = await User.findOne({
            userId
        });

        if(existingUser){

            return res.status(400).json({
                message: 'User already exists'
            });
        }

        // Hash Password
        const hashedPassword =
            await bcrypt.hash(password, 10);

        // Create User
        const user = await User.create({

            userId,
            password: hashedPassword,
            role

        });

        res.status(201).json({

            success: true,
            message: 'User Registered',
            user

        });

    } catch(error){

        res.status(500).json({
            message: error.message
        });
    }
};


// LOGIN API
const loginUser = async (req, res) => {

    try {

        const {
            userId,
            password
        } = req.body;

        const user = await User.findOne({
            userId
        });

        if(!user){

            return res.status(401).json({
                message: 'User not found'
            });
        }

        // Compare Password
        const isMatch =
            await bcrypt.compare(
                password,
                user.password
            );

        if(!isMatch){

            return res.status(401).json({
                message: 'Invalid Password'
            });
        }

        // Delay Simulation
        await new Promise(resolve =>
            setTimeout(resolve, 3000)
        );

        res.status(200).json({

            success: true,
            message: 'Login Success',

            user: {
                id: user._id,
                userId: user.userId,
                role: user.role
            }

        });

    } catch(error){

        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    registerUser,
    loginUser
};