import mongoose from 'mongoose';

/** * Inquiry schema for event booking management
 * Defines data structure for client event requests
 */
const InquirySchema = new mongoose.Schema({
  clientName: { type: String, required: true },
  eventDate: { type: String, required: true },
  eventType: { type: String, required: true }, 
  budget: { type: Number, required: true },
  note: { type: String, default: '' },
  status: { 
    type: String, 
    enum: ['New', 'Contacted', 'Confirmed', 'Rejected'], 
    default: 'New' 
  },
  // Reference to the vendor who received this inquiry
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

// Prevent model recompilation during hot-reloads
const Inquiry = mongoose.models.Inquiry || mongoose.model('Inquiry', InquirySchema);
export default Inquiry;