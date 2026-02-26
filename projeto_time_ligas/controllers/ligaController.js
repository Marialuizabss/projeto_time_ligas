const Liga = require('../models/Liga');

class LigaController {
    // Listar todas as ligas
    static async index(req, res) {
        try {
            const ligas = await Liga.findAll();
            res.render('ligas/index', { ligas });
        } catch (error) {
            req.flash('error', 'Erro ao listar ligas');
            res.redirect('/');
        }
    }

    // Mostrar formulário de criação
    static async create(req, res) {
        res.render('ligas/create');
    }

    // Salvar nova liga
    static async store(req, res) {
        try {
            const { nome, pais, ano_criacao } = req.body;

            // Validações básicas
            if (!nome || !pais) {
                req.flash('error', 'Nome e país são obrigatórios');
                return res.redirect('/ligas/create');
            }

            await Liga.create({ nome, pais, ano_criacao: ano_criacao || null });
            req.flash('success', 'Liga cadastrada com sucesso!');
            res.redirect('/ligas');
        } catch (error) {
            req.flash('error', 'Erro ao cadastrar liga');
            res.redirect('/ligas/create');
        }
    }

    // Mostrar formulário de edição
    static async edit(req, res) {
        try {
            const { id } = req.params;
            const liga = await Liga.findById(id);

            if (!liga) {
                req.flash('error', 'Liga não encontrada');
                return res.redirect('/ligas');
            }

            res.render('ligas/edit', { liga });
        } catch (error) {
            req.flash('error', 'Erro ao buscar liga');
            res.redirect('/ligas');
        }
    }

    // Atualizar liga
    static async update(req, res) {
        try {
            const { id } = req.params;
            const { nome, pais, ano_criacao } = req.body;

            // Validações básicas
            if (!nome || !pais) {
                req.flash('error', 'Nome e país são obrigatórios');
                return res.redirect(`/ligas/${id}/edit`);
            }

            const updated = await Liga.update(id, { nome, pais, ano_criacao: ano_criacao || null });

            if (updated) {
                req.flash('success', 'Liga atualizada com sucesso!');
            } else {
                req.flash('error', 'Liga não encontrada');
            }

            res.redirect('/ligas');
        } catch (error) {
            req.flash('error', 'Erro ao atualizar liga');
            res.redirect(`/ligas/${req.params.id}/edit`);
        }
    }

    // Deletar liga
    static async destroy(req, res) {
        try {
            const { id } = req.params;

            // Verificar se há times associados
            const hasTimes = await Liga.hasTimes(id);
            if (hasTimes) {
                req.flash('error', 'Não é possível excluir liga com times associados');
                return res.redirect('/ligas');
            }

            const deleted = await Liga.delete(id);

            if (deleted) {
                req.flash('success', 'Liga excluída com sucesso!');
            } else {
                req.flash('error', 'Liga não encontrada');
            }

            res.redirect('/ligas');
        } catch (error) {
            req.flash('error', 'Erro ao excluir liga');
            res.redirect('/ligas');
        }
    }
}

module.exports = LigaController;

