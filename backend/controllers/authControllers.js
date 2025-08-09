import bcrypt from 'bcryptjs';
import User from '../model/UserModel.js';
import jwt from 'jsonwebtoken';



export const signupController = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        if (!name || !email || !password) {
            return res.status(400).json({ error: 'All fields are required!' });
        }

        // Check if user with the same email already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'User with the same email already exists!' });
        }

        // Convert password to string and hash it
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create and save user
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });

        res.status(201).json({ message: 'User registered successfully!', user });
    } 
    catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Something went wrong on the server!' });
    }
};


export const loginController = async (req, res) => {
    const { email, password } = req.body;
  
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ error: 'User not found!' });
        }
  
        const isPasswordCorrect = await bcrypt.compare(password, user.password); 
        if (!isPasswordCorrect) {
            return res.status(400).json({ error: 'Invalid credentials!' });
        }
  
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );
  
        res.status(200).json({message:"Login Successful!", token, user: { id: user._id, name: user.name, role: user.role,email: user.email } });
    } 
    catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Error Logging In' });
    }
};


export const forgotPasswordController = async (req, res) => {
    const { email, newPassword } = req.body;
  
    try {
      const user = await User.findOne({ email });
      if (!user) return res.status(404).json({ error: 'User not found!' });
  
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      user.password = hashedPassword;
      await user.save();
  
      res.status(200).json({ message: 'Password updated successfully!' });
    } catch (err) {
      res.status(500).json({ error: 'Error updating password!' });
    }
  };
  