const express = require('express');
const app = express();
const port = 8026;
let users = [];



app.set('view engine', 'ejs')
app.use(express.urlencoded({extended: true}))
const customers = [
    {
        id: 1,
        name: 'John Doe',
        age: 20,
        gender: 'male'
    },
    {
        id: 2,
        name: 'Peace',
        age: 20,
        gender: 'male'
    }

]

const musicList = [
    {
        id: 1,
        title: 'Helm',
        artist: 'Anendlessocean',
        songUrl: 'https://open.spotify.com/track/2uJQmhvvsnml7pp31TsIEi?si=bc738fd1d9794bc8',
        image: 'https://www.deezer.com/en/album/767114671',
        albulm: 'Sceptre'
    },
     {
        id: 2,
        title: 'Alone',
        artist: 'Anendlessocean',
        songUrl: 'https://open.spotify.com/track/2Im4gW7xrTDqQFOIjxkb7j?si=d059f888bf74448a',
        image: 'https://genius.com/albums/Anendlessocean/Sceptre',
        albulm: 'Decagon'
    },
     {
        id: 3,
        title: 'P&A 2',
        artist: 'Anendlessocean',
        songUrl: '',
        image: 'https://www.deezer.com/en/album/767114671',
        albulm: 'Sceptre'
    },
     {
        id: 4,
        title: 'River',
        artist: 'Anendlessocean',
        songUrl: 'https://open.spotify.com/track/1b13htqq2fwS2BGVDeRs2K?si=ce3797ed25aa426d',
        image: 'https://www.deezer.com/en/album/767114671',
        albulm: 'Sceptre'
    },
     {
        id: 5,
        title: 'ZA',
        artist: 'Anendlessocean',
        songUrl: 'https://open.spotify.com/track/4vvIfjevoH1MnDFL3njK4C?si=09e54a91ded54f12',
        image: 'https://www.deezer.com/en/album/767114671',
        albulm: 'Sceptre'
    },
     {
        id: 6,
        title: 'EL',
        artist: 'Anendlessocean',
        songUrl: 'https://open.spotify.com/track/452PmGGfuTUug4Oev3syAX?si=5a28078ca7fb4010',
        image: 'https://www.deezer.com/en/album/767114671',
        albulm: 'Sceptre'
    },
     {
        id: 7,
        title: 'A.T.A',
        artist: 'Anendlessocean',
        songUrl: 'https://open.spotify.com/track/4OxIyqfezfDoxtgsRDJWwN?si=19185d318e9e427f',
        image: 'https://www.deezer.com/en/album/767114671',
        albulm: 'Sceptre'
    },
     {
        id: 8,
        title: 'Signs',
        artist: 'Anendlessocean',
        songUrl: 'https://open.spotify.com/track/06dywRHIQlOKRxzr3BcVYQ?si=d2b0d8b5c41f4b01',
        image: 'https://music.apple.com/ng/album/sceptre-ep/1818498867',
        albulm: 'Octagon'

    },
     {
        id: 9,
        title: 'Sori',
        artist: 'Anendlessocean',
        songUrl: 'https://open.spotify.com/track/3gjxolEC6NkmsPSzwLMTWn?si=d410426ef37341a6',
        image: 'https://music.apple.com/ng/album/sceptre-ep/1818498867',
        albulm: 'Octagon'
    },
     {
        id: 10,
        title: 'Confidential',
        artist: 'Anendlessocean',
        songUrl: 'https://open.spotify.com/track/0I5NBeemNmMyngKnZfshlG?si=89c5f0de1946405c',
        image: 'https://music.apple.com/ng/album/sceptre-ep/1818498867'
    }
]
app.get('/customers', (req, res) => {
    res.send(customers)
})

app.get('/music-list', (req, res) => {
    res.send(musicList)
})
app.get('/', (req, res) => {
    console.log('Running')
    res.send('Your request')
})

app.get('/homepage', (req, res) => {
    res.sendFile(__dirname + '/index.html')
})

app.get('/dashboard', (req, res) => {
    let students = ['Ola', 'Doye', 'Sammy']
    res.render('dashboard', {name: 'Ola', students})
})

app.get('/signup', (req, res) => {
    res.render('signup')
})

app.post('/login', (req, res) => {
    const user = req.body;  
    users.push(user);   
    console.log(users);
    
    res.send('Sign up successful')
})

app.listen(port, () => {
    console.log(`Server running on port ${port}`);

})