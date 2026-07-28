const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
});

client.on('qr', (qr) => {
    qrcode.generate(qr, { small: true });
    console.log('^^^ ESCANEA ESTE CÓDIGO QR CON TU WHATSAPP ^^^');
});

client.on('ready', () => {
    console.log('¡El bot está en línea y conectado con éxito!');
});

client.on('message', message => {
    if (message.body.toLowerCase() === 'hola') {
        message.reply('¡Hola! Soy un bot(sub-bot) en que puedo ayudarte?')
    }
});

client.initialize();
