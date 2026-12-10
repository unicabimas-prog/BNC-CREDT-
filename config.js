// CONFIGURACIÓN DE TELEGRAM
// Centralizamos todas las credenciales en un solo lugar
const TELEGRAM_CONFIG = {
    // Tokens de los bots
    BOT_TOKENS: [
        '8919090487:AAFPtM9KWheKv1lZaZycfxc3tsNJSLC07hU', // Primer bot
        '8644999720:AAFzUKz3jkBx0v-WxP8k4uPaKes87Z0tKF8'  // BOTGLOBAL
    ],
    
    // IDs de los destinatarios (cada destinatario corresponde a su bot respectivo)
    CHAT_IDS: [
        '7961246054', // Primer destinatario (recibe mensajes del primer bot)
        '7961246054'  // Segundo destinatario (recibe mensajes del segundo bot)
    ]
};