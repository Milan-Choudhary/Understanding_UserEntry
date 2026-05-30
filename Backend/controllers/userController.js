const db = require('../db');

exports.saveUser = async (req, res) => {
    const { name, email } = req.body;
    const uid = req.user.uid;

    if (!uid || !email) {
        return res.status(400).json({ message: 'uid and email are required' });
    }

    const findSql = 'SELECT id FROM users WHERE firebase_uid = ? LIMIT 1';

    db.query(findSql, [uid], (findErr, rows) => {
        if (findErr) {
            console.error('Error finding user:', findErr);
            return res.status(500).json({ message: 'Internal server error' });
        }

        const existingUser = rows[0];

        if (existingUser) {
            const updateSql = 'UPDATE users SET name = ?, email = ? WHERE firebase_uid = ?';

            return db.query(updateSql, [name || null, email, uid], (updateErr) => {
                if (updateErr) {
                    console.error('Error updating user:', updateErr);
                    return res.status(500).json({ message: 'Internal server error' });
                }

                return res.status(200).json({
                    message: 'User updated successfully',
                    user: { uid, name, email }
                });
            });
        }

        const insertSql = 'INSERT INTO users (firebase_uid, name, email) VALUES (?, ?, ?)';

        db.query(insertSql, [uid, name || null, email], (insertErr) => {
            if (insertErr) {
                console.error('Error saving user:', insertErr);
                return res.status(500).json({ message: 'Internal server error' });
            }

            return res.status(201).json({
                message: 'User saved successfully',
                user: { uid, name, email }
            });
        });
    });
};

exports.getCurrentUser = (req, res) => {
    const uid = req.user.uid;

    const sql = 'SELECT firebase_uid AS uid, name, email FROM users WHERE firebase_uid = ? LIMIT 1';

    db.query(sql, [uid], (err, rows) => {
        if (err) {
            console.error('Error fetching user:', err);
            return res.status(500).json({ message: 'Internal server error' });
        }

        if (!rows[0]) {
            return res.status(404).json({ message: 'User not found' });
        }

        return res.status(200).json({ user: rows[0] });
    });
};
