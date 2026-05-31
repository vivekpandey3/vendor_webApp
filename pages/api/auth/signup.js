import dbConnect from '../../../lib/dbConnect';
import User from '../../../models/user';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  try {
    await dbConnect();
    const { name, email, password, category, location, contact } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    // Yahan bcrypt.hash karne ki zaroorat NAHI hai, 
    // kyunki tumhare model ka "pre-save" hook ise automatic handle kar raha hai.
    const newUser = await User.create({ 
        name, 
        email, 
        password, // Plain password bhejo, model hash karega
        category, 
        location, 
        contact 
    });

    return res.status(201).json({ success: true, message: 'User created' });
  } catch (err) {
    console.error('Signup Error:', err);
    return res.status(500).json({ success: false, message: err.message });
  }
}