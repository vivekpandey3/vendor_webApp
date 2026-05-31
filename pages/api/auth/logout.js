import { serialize } from 'cookie';

/**
 * Logout API handler
 * Clears authentication token by invalidating the cookie
 */
export default async function handler(req, res) {
  // Enforce POST method for security and state modification
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  // Clear authentication cookie by setting maxAge to 0 and providing an expiry date
  const serializedCookie = serialize('token', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 0,
    expires: new Date(0), // Ensuring browser deletes the cookie immediately
    path: '/',
  });

  res.setHeader('Set-Cookie', serializedCookie);
  
  // Return successful logout confirmation
  return res.status(200).json({ success: true, message: 'Logged out successfully' });
}