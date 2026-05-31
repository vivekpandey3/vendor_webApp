import dbConnect from '../../../lib/dbConnect';
import User from '../../../models/user';
import jwt from 'jsonwebtoken';
import { serialize } from 'cookie'; // Fixed import syntax

/** * Login API handler for authentication
 * Verifies credentials and issues a secure JWT cookie
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  try {
    await dbConnect();
    const { email, password } = req.body;

    // Validate request body
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Credentials missing' });
    }

    // Find user in database
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email' });
    }

    // Verify user password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid password' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    // Set secure authentication cookie
    const serializedCookie = serialize('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24, // 24 hours
      path: '/',
    });

    res.setHeader('Set-Cookie', serializedCookie);

    // Return success response with user data
    return res.status(200).json({
      success: true,
      message: 'Authentication successful',
      user: { id: user._id, name: user.name, email: user.email }
    });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}