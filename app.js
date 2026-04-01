// ButtonBuilder,
// // ButtonStlye,
// // ButtonBuilder,
// // ModalBuilder,
// // TextInputBuiilder,
// // TextInputStyle
import dotenv from 'dotenv';
dotenv.config();
import { Client, Events, GatewayIntentBits } from 'discord.js';
import { Filter } from 'bad-words'

const filter = new Filter()
const cursewords = filter.list;
const recordKeeper = {}


const client = new Client ({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.DirectMessages,
        GatewayIntentBits.MessageContent
    ]
})

client.once(Events.ClientReady, readyClient => {
    console.log(`Ready! Logged in as ${readyClient.user.tag}`);
});



client.on("messageCreate", async (message) => {
    // console.log(message.content)
    if(cursewords.includes(message.content.toLowerCase())){
        if(message.author.username in recordKeeper){
            recordKeeper[message.author.username]++
        } else{
            recordKeeper[message.author.username] = 0
        }
        message.channel.send(`BUSTED! Do not use such foul language ${message.author}`)
    }
    if(recordKeeper[message.author.username] > 3){
        try {
            message.member.kick();
            message.channel.send(`Too many curses, goodbye ${message.author}`)
        } catch (error) {
            console.log(error);
            message.channel.send(`There was an error kicking ${message.author}`)
        }
    }
    console.log(recordKeeper);
    
})

client.login(process.env.DISCORD_TOKEN);