import dbConnect from '../../../lib/dbConnect';
import Inquiry from '../../../models/inquiry';
import cookie from 'cookie';
import jwt from 'jsonwebtoken';

/** * Inquiry API handler
 * Retrieves vendor-specific inquiries or seeds demo data
 */
export default async function handler(req, res) {
  await dbConnect();

  // Extract authentication token from cookies
  const cookies = cookie.parse(req.headers.cookie || '');
  const token = cookies.token;

  if (!token) {
    return res.status(401).json({ success: false, message: 'Unauthorized access' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'starvnt_secret_key');
    const vendorId = decoded.userId;

    // Handle GET request to retrieve or seed inquiries
    if (req.method === 'GET') {
      let inquiries = await Inquiry.find({ vendorId: vendorId });

      // Auto-seed demo inquiries if vendor has no data
      if (inquiries.length === 0) {
        const defaultInquiries = [
          { clientName: "Ananya Iyer", eventDate: "2026-06-22", eventType: "Corporate Gala", budget: 75000, note: "Audio systems and stage lighting required.", status: "New", vendorId: vendorId },
          { clientName: "Preeti Patel", eventDate: "2026-07-05", eventType: "Birthday Bash", budget: 20000, status: "New", note: "Small indoor party sound system.", vendorId: vendorId },
          { clientName: "Amit Verma", eventDate: "2026-05-28", eventType: "College Fest", budget: 120000, status: "New", note: "Outdoor concert line-array setup.", vendorId: vendorId },
          { clientName: "Rahul Sharma", eventDate: "2026-06-15", eventType: "Wedding Sangeet", budget: 45000, status: "New", note: "Need full light and sound setup for 200 people.", vendorId: vendorId }
        ];

        await Inquiry.insertMany(defaultInquiries);
        inquiries = await Inquiry.find({ vendorId: vendorId });
      }

      return res.status(200).json({ success: true, data: inquiries });
    }

    return res.status(405).json({ success: false, message: 'Method not allowed' });
  } catch (error) {
    console.error("Inquiry API Error:", error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
}