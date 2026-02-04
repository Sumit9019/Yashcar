import { auth } from '../config/firebaseAdmin.js';

export const authenticate = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ success: false, error: 'Unauthorized: No token provided' });
        }

        const token = authHeader.split('Bearer ')[1];

        // Development Bypass
        if (process.env.NODE_ENV === 'development' && token === 'dev-token-bypass') {
            console.warn('⚠️ using dev-token-bypass for authentication');
            req.user = { uid: 'dev-user', email: 'admin@dev.com' };
            return next();
        }

        const decodedToken = await auth.verifyIdToken(token);
        req.user = decodedToken;
        next();
    } catch (error) {
        console.error('Auth Error:', error);
        return res.status(401).json({ success: false, error: 'Unauthorized: Invalid token' });
    }
};
