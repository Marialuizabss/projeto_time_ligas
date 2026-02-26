const db = require('../config/database');

class Time {
    // Buscar todos os times com nome da liga
    static async findAll() {
        try {
            const [rows] = await db.query(`
                SELECT t.*, l.nome as liga_nome 
                FROM times t 
                INNER JOIN ligas l ON t.liga_id = l.id 
                ORDER BY t.nome ASC
            `);
            return rows;
        } catch (error) {
            throw error;
        }
    }

    // Buscar time por ID
    static async findById(id) {
        try {
            const [rows] = await db.query(`
                SELECT t.*, l.nome as liga_nome 
                FROM times t 
                INNER JOIN ligas l ON t.liga_id = l.id 
                WHERE t.id = ?
            `, [id]);
            return rows[0];
        } catch (error) {
            throw error;
        }
    }

    // Criar novo time
    static async create(time) {
        try {
            const { nome, cidade, ano_fundacao, liga_id } = time;
            const [result] = await db.query(
                'INSERT INTO times (nome, cidade, ano_fundacao, liga_id) VALUES (?, ?, ?, ?)',
                [nome, cidade, ano_fundacao || null, liga_id]
            );
            return result.insertId;
        } catch (error) {
            throw error;
        }
    }

    // Atualizar time
    static async update(id, time) {
        try {
            const { nome, cidade, ano_fundacao, liga_id } = time;
            const [result] = await db.query(
                'UPDATE times SET nome = ?, cidade = ?, ano_fundacao = ?, liga_id = ? WHERE id = ?',
                [nome, cidade, ano_fundacao || null, liga_id, id]
            );
            return result.affectedRows > 0;
        } catch (error) {
            throw error;
        }
    }

    // Deletar time
    static async delete(id) {
        try {
            const [result] = await db.query('DELETE FROM times WHERE id = ?', [id]);
            return result.affectedRows > 0;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = Time;

