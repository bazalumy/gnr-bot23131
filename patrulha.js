module.exports = {
  name: 'patrulha',
  description: 'Inicia uma patrulha.',
  execute(message, args) {
    message.channel.send(`🚓 [GNR] ${message.author.username} iniciou uma patrulha na zona designada.`);
  }
};
