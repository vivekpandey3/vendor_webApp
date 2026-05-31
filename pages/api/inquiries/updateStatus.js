import dbConnect from '../../../lib/dbConnect';
import Inquiry from '../../../models/inquiry';

/** * Inquiry Status Update Handler
 * Updates event inquiry status in database
 */
export default async function handler(req, res) {
  // Validate request method
  if (req.method !== 'PUT') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  await dbConnect();
  const { inquiryId, newStatus } = req.body;

  try {
    // Perform atomic status update
    const updatedInquiry = await Inquiry.findByIdAndUpdate(
      inquiryId,
      { status: newStatus },
      { new: true }
    );

    if (!updatedInquiry) {
      return res.status(404).json({ success: false, message: 'Inquiry not found' });
    }

    return res.status(200).json({ success: true, data: updatedInquiry });
  } catch (error) {
    console.error("Status update error:", error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
}