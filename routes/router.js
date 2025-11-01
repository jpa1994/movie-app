const express = require('express')
const router = express.Router()
const axios = require('axios')
const getMovie = require('../helpers/getMovie')


router.use(express.static('public'))

// http://localhost:3000 => home page
router.get('/', (req, res)=> {
    // res.send('working...')
    const url = 'https://api.sampleapis.com/movies'

    axios.get(url)
        .then(resp => {
            // console.log(resp.data)
            // move to helper...
            // const randomMovie = resp.data[Math.floor(Math.random() * resp.data.length)]

            res.render('pages/home', {
                title: "John's Movie App",
                name: "john's movie app",
                movie: getMovie(resp.data)
            })
        })
})

const endpoints = [
    'animation',
    'classic',
    'comedy',
    'drama',
    'horror',
    'family',
    'mystery',
    'western'
]

endpoints.forEach(endpoint => {
    router.use(`/movies/${endpoint}`, require(`./api/${endpoint}Routes`))
})
// router.use('/animation', require('./api/animationRoutes'))

// error handling
router.use((req, res, next) => {
    res.status(404).render('pages/404', {
        title: '404 Error',
        name: '404 Error. This page does not exist.'
    })
})

module.exports = router