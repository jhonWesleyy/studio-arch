export const contactCopy = {
  example: "Preencher com exemplos",
  successTitle: "Simulação concluída",
  success: "Os dados foram validados. Nenhuma mensagem foi enviada.",
  examplePending: "Preenchendo campos vazios…",
  exampleReady: "Revise os campos antes de simular o envio.",
  restart: "Testar novamente",
  pending: "Validando os dados…",
  review: "Revise os campos indicados.",
  messageHelp: "Conta um pouco sobre o terreno ou o que você imagina para o projeto.",
  failures: {
    "slow-down": "Aguarde alguns segundos e tente novamente.",
    "rate-limit": "Muitas tentativas. Aguarde um minuto antes de tentar novamente.",
    unavailable: "Não foi possível concluir a simulação. Tente novamente.",
  },
  validation: {
    name: "Informe um nome fictício.",
    email: "Use um endereço fictício, como nome@example.com.",
    projectType: "Escolha o tipo de projeto.",
    location: "Informe a cidade e o estado do projeto.",
    startTime: "Selecione um dos prazos da lista.",
    max: (limit: number) => `Use até ${limit} caracteres.`,
  },
};
