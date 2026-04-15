import { UserRepository } from '../../domain/repositories/UserRepository.js';
import { pool } from '../database/postgres.js';


export class UserRepositoryPostgres extends UserRepository {
    async create({ name, email }) {
        const { rows } = await pool.query(
            'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *',
            [name, email]
        );
        return rows[0];
    }


    async findAll() {
        const { rows } = await pool.query('SELECT * FROM users ORDER BY id');
        return rows;
    }


    async findById(id) {
        const { rows } = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
        return rows[0] || null;
    }


    async update(id, { name, email }) {
        const { rows } = await pool.query(
            'UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING *',
            [name, email, id]
        );
        return rows[0];
    }


    async delete(id) {
        await pool.query('DELETE FROM users WHERE id = $1', [id]);
        return true;
    }

    async duplicateEmail(email) {
        return pool.query('SELECT 1 FROM users WHERE email = $1', [email])
            .then(result => result.rowCount > 0);
    }
}