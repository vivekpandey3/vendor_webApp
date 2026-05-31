import mongoose from 'mongoose';
import bcrypt from 'bcryptjs'; // 'bcryptjs' use karna zyada safe hota hai Next.js mein

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  category: { type: String, default: '' },
  location: { type: String, default: '' },
  contact: { type: String, default: '' },
}, { timestamps: true });

// Hash password before saving to database
UserSchema.pre('save', async function (next) { // <--- 'next' add kiya
  if (!this.isModified('password')) return next();
  
  try {
    this.password = await bcrypt.hash(this.password, 10);
    next(); // <--- Yeh hona bahut zaroori hai
  } catch (error) {
    next(error);
  }
});

// Compare input password
UserSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

const User = mongoose.models.User || mongoose.model('User', UserSchema);
export default User;