const mongoose = require('mongoose');

const mongooseURI = "mongodb://localhost:27017/";

const connectToMongo = () => {
    mongoose.connect(mongooseURI).then(() => console.log("Connected To Mongo Sucessfully!")).catch((e) => console.log(e.message))
};

module.exports = connectToMongo;