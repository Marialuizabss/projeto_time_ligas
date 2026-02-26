const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
const session = require('express-session');
const flash = require('express-flash');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Importar rotas
const ligaRoutes = require('./routes/ligaRoutes');
const timeRoutes = require('./routes/timeRoutes');

// Importar middleware
const messagesMiddleware = require('./middleware/messages');

// Configuração do EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middlewares
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));

// Configuração de sessão para flash messages
app.use(session({
    secret: 'times-ligas-secret-key',
    resave: false,
    saveUninitialized: false
}));

app.use(flash());
app.use(messagesMiddleware);

// Rotas
app.get('/', (req, res) => {
    res.render('index');
});

app.use('/ligas', ligaRoutes);
app.use('/times', timeRoutes);

// Rota 404
app.use((req, res) => {
    res.status(404).render('404', { title: 'Página não encontrada' });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
    console.log(`Acesse: http://localhost:${PORT}`);
});

