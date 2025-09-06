import bcrypt from 'bcryptjs';
import User from "../Models/User.Model.js"

export const createUser = (email, password, role) => {
    const newUser = {
        id: User.length + 1,
        email,
        password,
        role: role || 'user'
    };
    User.push(newUser);
    return newUser;
};