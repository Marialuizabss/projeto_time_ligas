const db = require('../config/database');

class Liga {
    // Buscar todas as ligas
    static async findAll() {
        try {
            const [rows] = await db.query('SELECT * FROM ligas ORDER BY nome ASC');
            return rows;
        } catch (error) {
            throw error;
        }
    }

    // Buscar liga por ID
    static async findById(id) {
        try {
            const [rows] = await db.query('SELECT * FROM ligas WHERE id = ?', [id]);
            return rows[0];
        } catch (error) {
            throw error;
        }
    }

    // Criar nova liga
    static async create(liga) {
        try {
            const { nome, pais, ano_criacao } = liga;
            const [result] = await db.query(
                'INSERT INTO ligas (nome, pais, ano_criacao) VALUES (?, ?, ?)',
                [nome, pais, ano_criacao || null]
            );
            return result.insertId;
        } catch (error) {
            throw error;
        }
    }

    // Atualizar liga
    static async update(id, liga) {
        try {
            const { nome, pais, ano_criacao } = liga;
            const [result] = await db.query(
                'UPDATE ligas SET nome = ?, pais = ?, ano_criacao = ? WHERE id = ?',
                [nome, pais, ano_criacao || null, id]
            );
            return result.affectedRows > 0;
        } catch (error) {
            throw error;
        }
    }

    // Deletar liga
    static async delete(id) {
        try {
            const [result] = await db.query('DELETE FROM ligas WHERE id = ?', [id]);
            return result.affectedRows > 0;
        } catch (error) {
            throw error;
        }
    }

    // Verificar se liga tem times associados
    static async hasTimes(id) {
        try {
            const [rows] = await db.query(
                'SELECT COUNT(*) as count FROM times WHERE liga_id = ?',
                [id]
            );
            return rows[0].count > 0;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = Liga;

