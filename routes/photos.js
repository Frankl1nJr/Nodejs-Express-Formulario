var express = require('express');
var router = express.Router();
const axios = require('axios');

const API_URL = 'http://localhost:4444/rest/fotos';

// LISTAR TODAS
router.get('/', async function (req, res, next) {
    try {
        const response = await axios.get(`${API_URL}/findAll/json`);
        const fotos = response.data;
        console.log('LISTAR /photos ->', fotos.length, 'fotos');
        res.render('fotos_formulario', { title: 'Photos', fotos });
    } catch (err) {
        console.error('Error obteniendo fotos:', err.message);
        res.render('fotos_formulario', { title: 'Photos', fotos: [] });
    }
});

router.get('/add', function (req, res, next) {
    res.redirect('/photos');
});

// CREAR
router.post('/save', async function (req, res, next) {
    let { title, description, rate } = req.body;

    let data = {
        titulo: title,
        descripcion: description,
        calificacion: rate,
        ruta: ''
    };

    try {
        await axios.post(`${API_URL}/save`, data);
        res.redirect('/photos');
    } catch (err) {
        console.error('Error al guardar foto:', err.message);
        res.redirect('/photos');
    }
});

// FILTRO POR ID
router.post('/filter/id', async function (req, res, next) {
    const idFilter = parseInt(req.body.idFilter);
    console.log('Filtro por ID ->', idFilter);

    if (isNaN(idFilter)) {
        return res.redirect('/photos');
    }

    try {
        const response = await axios.get(`${API_URL}/findAllById/${idFilter}/json`);
        const fotos = response.data; // ya es array
        console.log('Resultado filtro ID ->', fotos.length, 'fotos');
        res.render('fotos_formulario', { title: 'Photos', fotos });
    } catch (err) {
        console.error('Error consultando por ID:', err.message);
        res.redirect('/photos');
    }
});

// FILTRO POR RANGO (rate)
router.post('/filter/rate', async function (req, res, next) {
    const lower = parseFloat(req.body.lower);
    const higher = parseFloat(req.body.higher);
    console.log('Filtro por rango ->', lower, higher);

    if (isNaN(lower) || isNaN(higher)) {
        return res.redirect('/photos');
    }

    try {
        const response = await axios.get(
            `${API_URL}/findAllByRate/json`,
            { params: { lower, higher } }
        );
        const fotos = response.data;
        console.log('Resultado filtro rango ->', fotos.length, 'fotos');
        res.render('fotos_formulario', { title: 'Photos', fotos });
    } catch (err) {
        console.error('Error consultando por rango:', err.message);
        res.redirect('/photos');
    }
});

// EDITAR
router.get('/edit/:id', async function (req, res, next) {
    const id = req.params.id;

    try {
        const response = await axios.get(`${API_URL}/findAllById/${id}/json`);
        const foto = response.data[0];
        res.render('fotos_editar', { title: 'Editar foto', foto });
    } catch (err) {
        console.error('Error obteniendo foto para editar:', err.message);
        res.redirect('/photos');
    }
});

// ACTUALIZAR
router.post('/update', async function (req, res, next) {
    let { id, title, description, rate } = req.body;

    let data = {
        id,
        titulo: title,
        descripcion: description,
        calificacion: rate,
        ruta: ''
    };

    try {
        await axios.put(`${API_URL}/update`, data);
        res.redirect('/photos');
    } catch (err) {
        console.error('Error actualizando foto:', err.message);
        res.redirect('/photos');
    }
});

// ELIMINAR
router.post('/delete/:id', async function (req, res, next) {
    const id = req.params.id;

    try {
        await axios.delete(`${API_URL}/delete/${id}`);
        res.redirect('/photos');
    } catch (err) {
        console.error('Error eliminando foto:', err.message);
        res.redirect('/photos');
    }
});

module.exports = router;
