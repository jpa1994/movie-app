const getMovie =(arr)=> {

    const randomMovie = arr[Math.floor(Math.random() * arr.length)]
    return randomMovie
}

module.exports = getMovie