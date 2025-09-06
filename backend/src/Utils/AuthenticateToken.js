import jwt from 'jsonwebtoken';

export const SECRET_KEY = process.env.SECRET_JWT;

export const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.sendStatus(401);

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.sendStatus(403).json({ message: "User timeout" });
        req.user = user;
        next();
    });
};