const mongoose = require('mongoose');
const Schema = mongoose.Schema;

function formatWebsite(url) {
    if (!url) {
        return url;
    }

    if (url.indexOf('http://') !== 0 &&
        url.indexOf('https://') !== 0) {
        url = 'http://' + url;
    }

    return url;
}

const UserSchema = new Schema({
    firstName: String,
    lastName: String,
    email: String,

    // Predefined modifier: Remove extra whitespace
    username: {
        type: String,
        trim: true
    },

    password: String,

    created: {
        type: Date,
        default: Date.now
    },

    website: {
        type: String,
        set: formatWebsite,
        get: formatWebsite
    }
});

UserSchema.set('toJSON', {
    getters: true
});

+mongoose.model('User', UserSchema);
