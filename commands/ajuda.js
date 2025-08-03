module.exports = {
  name: 'ajuda',
  description: 'Mostra os comandos disponíveis.',
  execute(message, args) {
    message.channel.send('📋 Comandos disponíveis:\n!ajuda - Mostra esta lista\n!patrulha - Inicia patrulha\n!recrutar - Mensagem de recrutamento');
  }
};
