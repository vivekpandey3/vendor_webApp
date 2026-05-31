import dbConnect from '../../../lib/dbConnect';
import User from '../../../models/user';
import jwt from 'jsonwebtoken';
import cookie from 'cookie';

/** * Vendor Profile API Handler
 * Retrieves and updates vendor business metadata
 */
export default async function handler(req, res) {
  await dbConnect();

  // Extract authentication token from cookies
  const cookies = cookie.parse(req.headers.cookie || '');
  const token = cookies.token;

  if (!token) {
    return res.status(401).json({ success: false, message: 'Unauthorized. Please login.' });
  }

  try {
    // Verify token and extract vendor ID
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'starvnt_secret_key');
    const userId = decoded.userId;

    // Handle GET request to retrieve profile details
    if (req.method === 'GET') {
      const user = await User.findById(userId).select('-password');
      if (!user) {
        return res.status(404).json({ success: false, message: 'Vendor not found' });
      }
      return res.status(200).json({ success: true, data: user });
    }

    // Handle PUT/POST request to update vendor profile
    if (req.method === 'PUT' || req.method === 'POST') {
      const { name, category, location, contact } = req.body;

      // Update business fields with validation
      const updatedUser = await User.findByIdAndUpdate(
        userId,
        { name, category, location, contact },
        { new: true, runValidators: true }
      ).select('-password');

      return res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
        data: updatedUser
      });
    }

    return res.status(405).json({ success: false, message: 'Method not allowed' });

  } catch (error) {
    console.error("Profile API Error:", error);
    return res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
}