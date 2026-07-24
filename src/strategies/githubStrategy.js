const passport = require('passport');
const GitHubStrategy = require('passport-github2').Strategy;
const User = require('../models/User');

passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: process.env.GITHUB_CALLBACK_URL
},
    async (accessToken, refreshToken, profile, done) => {

        try {
            
            const email = profile.emails && profile.emails.length > 0 ? profile.emails[0].value : null;
            if (!email) throw new Error('No se pudo obtener el email de GitHub');

            let user = await User.findOne({ email });

            if (!user) {

                const bcrypt = require('bcrypt');
                const randomPassword = Math.random().toString(36).slice(-8);
                const hashedPassword = await bcrypt.hash(randomPassword, 10);

                user = await User.create({
                    first_name: profile.displayName || profile.username,
                    last_name: 'GitHub_User',
                    email: email,
                    password: hashedPassword,
                    role: 'user'
                });
            }

            return done(null, user);
        } catch (error) {
            return done(error, null);
        }
    }
));

// --- SERIALIZACIÓN Y DESERIALIZACIÓN ---

passport.serializeUser((user, done) => {
    done(null, user._id);
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await User.findById(id);
        done(null, user);
    } catch (error) {
        done(error, null);
    }
});