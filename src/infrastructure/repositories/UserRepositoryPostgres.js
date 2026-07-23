import { UserRepository } from '../../domain/repositories/UserRepository.js';
import { pool } from '../database/postgres.js';


export class UserRepositoryPostgres extends UserRepository {
    async create({ name, email, passwordHash }) {
        const { rows } = await pool.query(
            `INSERT INTO users (name, email, password_hash)
             VALUES ($1, $2, $3)
             RETURNING id, name, email, created_at`,
            [name, email, passwordHash]
        );
        return rows[0];
    }


    async findAll({ limit, offset } = {}) {
        let query = 'SELECT id, name, email, created_at FROM users ORDER BY id';
        const values = [];

        if (limit !== undefined) {
            query += ` LIMIT $${values.length + 1}`;
            values.push(limit);
        }

        if (offset !== undefined) {
            query += ` OFFSET $${values.length + 1}`;
            values.push(offset);
        }

        const { rows } = await pool.query(query, values);
        return rows;
    }


    async findById(id) {
        const { rows } = await pool.query(
            'SELECT id, name, email, created_at FROM users WHERE id = $1',
            [id]
        );
        return rows[0] || null;
    }

    async findByEmailWithPassword(email) {
        const { rows } = await pool.query(
            'SELECT id, name, email, password, created_at FROM users WHERE email = $1',
            [email]
        );
        return rows[0] || null;
    }


    async update(id, { name, email }) {
        const { rows } = await pool.query(
            `UPDATE users
             SET name = $1, email = $2
             WHERE id = $3
             RETURNING id, name, email, created_at`,
            [name, email, id]
        );
        return rows[0];
    }


    async delete(id) {
        const { rows } = await pool.query(
            'DELETE FROM users WHERE id = $1 RETURNING id, name, email, created_at',
            [id]
        );
        return rows[0] || null;
    }

    async duplicateEmail(email) {
        return pool.query('SELECT 1 FROM users WHERE email = $1', [email])
            .then(result => result.rowCount > 0);
    }
}
