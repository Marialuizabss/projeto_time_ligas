const Time = require('../models/Time');
const Liga = require('../models/Liga');

class TimeController {
    // Listar todos os times
    static async index(req, res) {
        try {
            const times = await Time.findAll();
            res.render('times/index', { times });
        } catch (error) {
            req.flash('error', 'Erro ao listar times');
            res.redirect('/');
        }
    }

    // Mostrar formulário de criação
    static async create(req, res) {
        try {
            const ligas = await Liga.findAll();
            res.render('times/create', { ligas });
        } catch (error) {
            req.flash('error', 'Erro ao carregar formulário');
            res.redirect('/times');
        }
    }

    // Salvar novo time
    static async store(req, res) {
        try {
            const { nome, cidade, ano_fundacao, liga_id } = req.body;

            // Validações básicas
            if (!nome || !cidade || !liga_id) {
                req.flash('error', 'Nome, cidade e liga são obrigatórios');
                return res.redirect('/times/create');
            }

            await Time.create({ nome, cidade, ano_fundacao: ano_fundacao || null, liga_id });
            req.flash('success', 'Time cadastrado com sucesso!');
            res.redirect('/times');
        } catch (error) {
            req.flash('error', 'Erro ao cadastrar time');
            res.redirect('/times/create');
        }
    }

    // Mostrar formulário de edição
    static async edit(req, res) {
        try {
            const { id } = req.params;
            const time = await Time.findById(id);
            const ligas = await Liga.findAll();

            if (!time) {
                req.flash('error', 'Time não encontrado');
                return res.redirect('/times');
            }

            res.render('times/edit', { time, ligas });
        } catch (error) {
            req.flash('error', 'Erro ao buscar time');
            res.redirect('/times');
        }
    }

    // Atualizar time
    static async update(req, res) {
        try {
            const { id } = req.params;
            const { nome, cidade, ano_fundacao, liga_id } = req.body;

            // Validações básicas
            if (!nome || !cidade || !liga_id) {
                req.flash('error', 'Nome, cidade e liga são obrigatórios');
                return res.redirect(`/times/${id}/edit`);
            }

            const updated = await Time.update(id, { nome, cidade, ano_fundacao: ano_fundacao || null, liga_id });

            if (updated) {
                req.flash('success', 'Time atualizado com sucesso!');
            } else {
                req.flash('error', 'Time não encontrado');
            }

            res.redirect('/times');
        } catch (error) {
            req.flash('error', 'Erro ao atualizar time');
            res.redirect(`/times/${req.params.id}/edit`);
        }
    }

    // Deletar time
    static async destroy(req, res) {
        try {
            const { id } = req.params;
            const deleted = await Time.delete(id);

            if (deleted) {
                req.flash('success', 'Time excluído com sucesso!');
            } else {
                req.flash('error', 'Time não encontrado');
            }

            res.redirect('/times');
        } catch (error) {
            req.flash('error', 'Erro ao excluir time');
            res.redirect('/times');
        }
    }
}

module.exports = TimeController;

