var express = require('express'); 
var router = express.Router();
const axios = require('axios');   

// LISTA / PÁGINA PRINCIPAL
router.get('/', function (req, res, next) {
    res.render('fotos_formulario', { title: 'Photos' });
});

// FORMULARIO
router.get('/add', function (req, res, next) {
    res.render('fotos_formulario', { title: 'Photos' });
});

// GUARDAR
router.post('/save', async function (req, res, next) {

    let { title, description, rate } = req.body;

    const URL = 'http://localhost:4444/rest/fotos/save';

    let data = {
        titulo: title,
        descripcion: description,
        calificacion: rate,
        ruta: ''
    };

    try {
        const response = await axios.post(URL, data);   

        console.log('Respuesta API:', response.status, response.statusText);

        res.redirect('/photos');

    } catch (err) {
        console.error('Error al llamar al API:', err.message);
        res.redirect('/photos');
    }
});

module.exports = router;
