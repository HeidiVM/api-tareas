const express = require('express');
const app = express();

app.use(express.json());

// Ruta básica
app.get('/', (req, res) => {
    res.send('API de tareas funcionando ');
});

// Datos simulados
let tasks = [
    { id: 1, title: 'Estudiar Git' },
    { id: 2, title: 'Aprender Express' }
];

// Obtener tareas
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

// Crear tarea
app.post('/tasks', (req, res) => {
    const newTask = {
        id: tasks.length + 1,
        title: req.body.title
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});
// Eliminar tarea
app.delete('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    tasks = tasks.filter(task => task.id !== id);
    res.json({ message: 'Tarea eliminada' });
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});