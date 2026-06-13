
const express = require('express');
const mysql   = require('mysql2');
const cors    = require('cors');
const path    = require('path');

const app = express();
app.use(cors());
app.use(express.json());
const publicPath = path.join(__dirname, 'public');
app.use(express.static(publicPath));

app.get('/', (req, res) => {
    res.redirect('/login.html');
});

//DATABASE
const db = mysql.createConnection({
    host    : 'localhost',
    user    : 'root',
    password: '123456',
    database: 'Final_Web'
});

db.connect(err => {
    if (err) {
        console.log('Error al conectar con MySQL:', err);
        return;
    }
    console.log('Conectado a MySQL. ID:', db.threadId);
});

//LOGIN
app.post('/api/login', (req, res) => {
    const { email, password } = req.body || {};

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Faltan el email o la contraseña'
        });
    }

    const sql = 'SELECT * FROM usuarios WHERE email = ? AND contraseña = ?';
    db.query(sql, [email, password], (err, rows) => {
        if (err) {
            console.log('Error al validar login:', err);
            return res.status(500).json({ success: false, message: 'Error en el servidor' });
        }

        if (rows.length === 0) {
            return res.status(401).json({ success: false, message: 'Usuario o contraseña incorrectos' });
        }

        const usuario = rows[0];

        res.json({
            success: true,
            message: 'Login correcto',
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        });
    });
});

// Obtener todos
app.get('/api/usuarios', (req, res) => {
    db.query('SELECT * FROM usuarios', (err, rows) => {
        if (err) return res.status(500).json({ error: 'Error al obtener usuarios' });
        res.json(rows);
    });
});

// Crear nuevo
app.post('/api/usuarios', (req, res) => {
    const { nombre, email, password } = req.body || {};
    const sql = 'INSERT INTO usuarios (nombre, email, contraseña) VALUES (?, ?, ?)';
    db.query(sql, [nombre, email, password], (err, result) => {
        if (err) return res.status(500).json({ error: 'Error al insertar usuario' });
        res.json({ id: result.insertId, nombre, email });
    });
});

// Editar
app.put('/api/usuarios/:id', (req, res) => {
    const { id } = req.params;
    const { nombre, email } = req.body || {};

    const sql = 'UPDATE usuarios SET nombre = ?, email = ? WHERE id = ?';
    db.query(sql, [nombre, email, id], (err) => {
        if (err) return res.status(500).json({ error: 'Error al actualizar usuario' });
        res.json({ success: true });
    });
});

// Eliminar
app.delete('/api/usuarios/:id', (req, res) => {
    db.query('DELETE FROM usuarios WHERE id = ?', [req.params.id], (err) => {
        if (err) return res.status(500).json({ error: 'Error al eliminar usuario' });
        res.json({ success: true });
    });
});

//START
const PORT = 3000;
app.listen(PORT, () => {
    console.log('Servidor ejecutándose en http://localhost:' + PORT);
});
