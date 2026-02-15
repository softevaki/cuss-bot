const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Bot is alive!');
});

app.listen(3000, () => {
    console.log('Web server running');
});

const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

const triggers = {
    "fuck": ["Chill out you horny boy"],
    "bitch": ["Woof woof, yo mama"],
    "hoe": ["Hoe? Someone didn't get laid last night"],
    "slut": ["And when they call you a slut, you know it was worth it for once"],
    "whore": ["Screw her, literally with your pink dih"],
    "motherfucker": ["Oh we're talking about Aaron again?"],
    "shit": ["Ew you nasty fucker take those dirty pants off"],
    "ass": ["Yes, harder daddy 🍑"],
    "dih": ["Chill out daddy"],
    "cunt": ["Huh, Reese has weird favourite words "],
};

client.on('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', message => {
    if (message.author.bot) return;

    const content = message.content.toLowerCase();

    for (const word in triggers) {
        if (content.includes(word)) {
            const responses = triggers[word];
            const reply = responses[Math.floor(Math.random() * responses.length)];
            message.channel.send(reply);
            break;
        }
    }
});

client.login(process.env.TOKEN);

