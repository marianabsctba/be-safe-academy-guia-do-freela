import type { TemaDeSeguranca } from "./tipos";

export const TEMAS: TemaDeSeguranca[] = [
  {
    id: "golpes", titulo: "Golpes em plataformas de freelancing",
    texto: "O golpe quase sempre tenta tirar você da plataforma, onde não há custódia, histórico nem mediação.",
    sinais: ["Convite para conversar por outro aplicativo antes de qualquer detalhe", "Valor muito acima do mercado para tarefa simples", "Pressa para começar hoje"],
    acoes: ["Mantenha conversa e pagamento na plataforma", "Denuncie o anúncio", "Só comece com o valor em custódia ou depósito confirmado"],
  },
  {
    id: "clientes-ficticios", titulo: "Clientes fictícios",
    texto: "Perfis falsos usam nome e logotipo de empresas reais. O objetivo é obter trabalho grátis, documentos ou acesso.",
    sinais: ["E-mail gratuito em nome de empresa grande", "Conta criada há poucos dias", "Recusa a uma chamada curta"],
    acoes: ["Procure o contato no site oficial e confirme por lá", "Consulte o CNPJ na Receita Federal", "Não envie documento pessoal antes do contrato"],
  },
  {
    id: "pagamento-antecipado", titulo: "Pagamento antecipado pelo profissional",
    texto: "Quem trabalha recebe. Cobrança de taxa de liberação, treinamento ou equipamento para conseguir o projeto é golpe.",
    sinais: ["Pedido de Pix para reservar a vaga", "Cheque ou transferência maior que o combinado, com pedido de devolução da diferença"],
    acoes: ["Não pague ao cliente para trabalhar", "Não devolva diferença antes da compensação confirmada pelo banco", "Diferencie da taxa oficial da plataforma, que está nos termos dela"],
  },
  {
    id: "arquivos-maliciosos", titulo: "Arquivos maliciosos em supostos testes técnicos",
    texto: "Campanhas conhecidas usam entrevistas falsas para fazer desenvolvedores executarem projetos com malware.",
    sinais: ["Repositório que precisa ser executado para ver o problema", "Arquivo compactado com senha", "Pedido para desligar o antivírus", "Comando para colar no terminal"],
    acoes: ["Abra só em máquina virtual descartável, sem suas contas", "Leia scripts de instalação antes de executar", "Prefira editores em modo restrito para código desconhecido"],
  },
  {
    id: "engenharia-social", titulo: "Engenharia social",
    texto: "Atacantes podem usar você como caminho até o seu cliente. Freelancer com acesso é alvo.",
    sinais: ["Mensagem urgente de suposto diretor", "Mudança de dados bancários por mensagem", "Pedido de código recebido por SMS"],
    acoes: ["Confirme por um segundo canal já conhecido", "Combine com o cliente quem pode pedir o quê", "Nunca repasse código de verificação"],
  },
  {
    id: "roubo-credenciais", titulo: "Roubo de credenciais",
    texto: "Sua conta na plataforma vale dinheiro e reputação. Páginas falsas de login imitam as originais.",
    sinais: ["Link de login recebido por mensagem", "Domínio parecido, com uma letra trocada"],
    acoes: ["Use gerenciador de senhas; ele não preenche em domínio falso", "Ative MFA, de preferência com chave de acesso", "Digite o endereço ou use favoritos"],
  },
  {
    id: "projetos-ilicitos", titulo: "Projetos com objetivos ilícitos",
    texto: "Executar a parte técnica de um crime também gera responsabilidade. Não saber porque não perguntou é defesa fraca.",
    sinais: ["Criar página igual à de um banco", "Burlar verificação de identidade", "Coletar dados pessoais em massa sem explicar a finalidade"],
    acoes: ["Pergunte a finalidade e registre a resposta", "Recuse por escrito e encerre", "Denuncie à plataforma"],
  },
  {
    id: "invasao-sem-autorizacao", titulo: "Pedidos de invasão sem autorização",
    texto: "Recuperar a conta do ex, entrar no celular de alguém ou testar o site do concorrente não é serviço. Invadir dispositivo é crime, pelo art. 154-A do Código Penal.",
    sinais: ["O pedido trata de conta ou sistema de outra pessoa", "A pessoa diz que é dona, mas não comprova", "Pedido de sigilo absoluto"],
    acoes: ["Exija autorização assinada por quem tem poder sobre o alvo", "Valide a propriedade do domínio ou sistema", "Sem documento, não execute nem uma varredura"],
  },
  {
    id: "dados-cliente", titulo: "Proteção de dados do cliente",
    texto: "O melhor dado para guardar é o que você não recebeu. Peça amostra fictícia ou anonimizada sempre que servir.",
    acoes: ["Peça só o necessário", "Cifre o disco e a cópia de segurança", "Não cole dados do cliente em serviços ou IAs sem permissão escrita", "Combine a data de descarte e comprove"],
  },
  {
    id: "credenciais-temporarias", titulo: "Gestão de credenciais temporárias",
    texto: "Senha compartilhada apaga a diferença entre o que você fez e o que outra pessoa fez.",
    acoes: ["Peça conta nominal, com validade", "Receba segredos por cofre ou link de uso único, nunca por chat", "Guarde em gerenciador, separado por cliente", "Avise se suspeitar de exposição"],
  },
  {
    id: "ambientes-isolados", titulo: "Uso de ambientes isolados",
    texto: "Separar o trabalho da vida pessoal impede que um arquivo ruim alcance suas contas.",
    acoes: ["Use máquina virtual ou perfil exclusivo", "Desative pastas e área de transferência compartilhadas ao abrir arquivo suspeito", "Tire um snapshot limpo antes de começar"],
  },
  {
    id: "privilegio-minimo", titulo: "Privilégio mínimo",
    texto: "Acesso de administrador por comodidade aumenta o estrago e a sua responsabilidade.",
    acoes: ["Peça só as permissões da tarefa", "Comece com leitura; eleve quando precisar", "Recuse acesso que não vai usar e registre a recusa"],
  },
  {
    id: "segregacao", titulo: "Segregação entre clientes",
    texto: "Um cliente comprometido não pode virar a porta de entrada do próximo.",
    acoes: ["Uma máquina virtual, cofre e pasta por cliente", "Chaves SSH diferentes", "Perfis de navegador separados", "Nunca reutilize dado de um cliente como exemplo para outro"],
  },
  {
    id: "logs", titulo: "Logs e registro das atividades",
    texto: "Se algo der errado, seu registro é a diferença entre explicar e suspeitar.",
    acoes: ["Anote data, hora, sistema e ação", "Grave a sessão do terminal quando for permitido", "Guarde aprovações por escrito", "Não registre senhas"],
  },
  {
    id: "revogacao", titulo: "Revogação de acessos após a conclusão",
    texto: "Acesso esquecido é risco para o cliente e para você.",
    acoes: ["Peça a remoção por escrito no dia do aceite", "Apague chaves, tokens e VPN do seu lado", "Teste se o acesso caiu, com o cliente ciente", "Guarde a confirmação"],
  },
  {
    id: "confidencialidade", titulo: "Confidencialidade",
    texto: "Contar um caso com detalhes demais identifica o cliente, mesmo sem o nome.",
    acoes: ["Leia o acordo antes de assinar, inclusive prazo e multa", "Peça permissão para usar o caso no portfólio", "Tire metadados e nomes de capturas de tela"],
  },
  {
    id: "lgpd", titulo: "LGPD",
    texto: "Quem trata dados pessoais por ordem do cliente costuma atuar como operador, com deveres próprios de segurança e registro.",
    acoes: ["Defina no contrato os papéis e as instruções", "Combine o prazo para avisar o cliente sobre incidente", "Não use os dados para outra finalidade", "Busque orientação jurídica para o seu caso"],
  },
  {
    id: "responsabilidade", titulo: "Responsabilidade profissional",
    texto: "Dizer que não domina um assunto protege você e o cliente. Prometer segurança total não protege ninguém.",
    acoes: ["Aceite só o que consegue executar ou supervisionar", "Registre limitações na proposta e no relatório", "Avalie seguro de responsabilidade civil profissional", "Comunique erro logo, com plano de correção"],
  },
];

export interface SinalDeAlerta {
  id: string;
  texto: string;
  /** Um único sinal eliminatório já basta para recusar. */
  eliminatorio: boolean;
}

export const SINAIS: SinalDeAlerta[] = [
  { id: "sem-autorizacao", texto: "Pede acesso ou teste em sistema de outra pessoa, sem autorização do dono", eliminatorio: true },
  { id: "pagar", texto: "Pede que eu pague ou devolva dinheiro para começar", eliminatorio: true },
  { id: "ilicito", texto: "A finalidade parece ilegal ou o cliente se recusa a explicá-la", eliminatorio: true },
  { id: "desligar-protecao", texto: "Pede para desligar o antivírus ou colar comando no terminal", eliminatorio: true },
  { id: "credencial", texto: "Pede minha senha, código de verificação ou acesso à minha conta", eliminatorio: true },
  { id: "fora-plataforma", texto: "Quer sair da plataforma antes de combinar o trabalho", eliminatorio: false },
  { id: "executar", texto: "Exige executar um arquivo ou projeto para entender o pedido", eliminatorio: false },
  { id: "pressa", texto: "Tem urgência extrema e evita perguntas", eliminatorio: false },
  { id: "valor", texto: "O valor é alto demais para o que é pedido", eliminatorio: false },
  { id: "identidade", texto: "Não consigo confirmar quem é o cliente", eliminatorio: false },
  { id: "teste-gratis", texto: "Pede um teste gratuito que já é o trabalho", eliminatorio: false },
  { id: "escopo", texto: "Não aceita colocar o escopo por escrito", eliminatorio: false },
];

export type Veredito = "sem-sinais" | "cautela" | "recuse";

export function avaliarSinais(marcados: string[]): Veredito {
  const presentes = SINAIS.filter((sinal) => marcados.includes(sinal.id));
  if (presentes.some((sinal) => sinal.eliminatorio) || presentes.length >= 3) return "recuse";
  return presentes.length > 0 ? "cautela" : "sem-sinais";
}
