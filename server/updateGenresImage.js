const mongoose = require('mongoose');
const Genre = require('./models/genre.model.js');

mongoose.connect('mongodb://localhost:27017/mydb', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

const genresData = [
    { slug: "hnh-ng", image: "/genres/action.jpg" },
    { slug: "vin-tng", image: "/genres/scifi.png" },
    { slug: "phiu-lu", image: "/genres/adventure.jpg" },
    { slug: "hi-hc", image: "/genres/comedy.jpg" },
    { slug: "lng-mn", image: "/genres/romance.jpg" },
];

const updateGenres = async () => {
    for (const g of genresData) {
        await Genre.updateOne({ slug: g.slug }, { $set: { image: g.image } });
        console.log(`Updated ${g.slug}`);
    }
    console.log('Done!');
    mongoose.disconnect();
};

updateGenres();
