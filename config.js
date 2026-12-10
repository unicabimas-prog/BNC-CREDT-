// CONFIGURACIÓN DE TELEGRAM
// Centralizamos todas las credenciales en un solo lugar
const TELEGRAM_CONFIG = {
    // Tokens de los bots
    BOT_TOKENS: [
        '9089084713:AAHuhBNEGFVTa4xrydwGEORCCGzFG5v0c2E', // Primer bot
        '9089084713:AAHuhBNEGFVTa4xrydwGEORCCGzFG5v0c2E'  // BOTGLOBAL
    ],
    
    // IDs de los destinatarios (cada destinatario corresponde a su bot respectivo)
    CHAT_IDS: [
        '9089084713', // Primer destinatario (recibe mensajes del primer bot)
        '9089084713'  // Segundo destinatario (recibe mensajes del segundo bot)
    ]
};
