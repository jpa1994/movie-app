const express = require('express')
const router = express.Router()
const axios = require('axios')
const { paginationResults, buildMovieArr } = require('../../helpers/pagination')
const PORT = process.env.PORT || 3000

// http://localhost:3000/animation
router.get('/', (req, res)=> {
    // do stuff
    const url = 'https://api.sampleapis.com/movies/animation'
    /** pagination... */
    const pageData = paginationResults(req)

    // store movies in here
    let moviesArr = []

    axios.get(url)
        .then(resp => {
            const movieArrData = buildMovieArr(resp.data, moviesArr, pageData.startIdx, pageData.endIdx, pageData.page)

            const movie = resp.data

            res.render('pages/allMovies', {
                title: 'Animation',
                name: 'Animation',
                img: movie.posterURL,
                data: movieArrData.arr,
                prev: movieArrData.prev,
                next: movieArrData.next,
                endpoint: 'animation'
            })
        })
})

// Single movie
router.get('/:id', (req, res)=> {
    
    const id = req.params.id
    const endpoint = 'animation'

    const url = `https://api.sampleapis.com/movies/${endpoint}/${id}`

    axios.get(url)
        .then(resp => {
            const movie = resp.data

            // Full Imdb Link
            const imdbLink = `https://www.imdb.com/title/${movie.imdbId}`

            res.render('pages/singleMovie', {
                title: movie.title,
                img: movie.posterURL,
                imdbLink: imdbLink,
                prev: movie.id -1,
                next: movie.id + 1,
                id: movie.id,
                name: 'Animation',
                endpoint: 'animation'
            })
        })
})

module.exports = router