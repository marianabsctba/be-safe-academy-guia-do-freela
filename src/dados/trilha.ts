import type { Etapa } from "./tipos";

export const TRILHA: Etapa[] = [
  {
    id: "competencias", titulo: "Identificar as competências que já possui",
    resumo: "Parta do que você já resolveu de verdade, no trabalho, em curso ou em casa. Tarefa feita vale mais que tecnologia listada.",
    tarefas: ["Listar dez problemas de TI que você já resolveu", "Marcar quais você repetiria sem consultar tudo de novo", "Anotar que prova você tem de cada um"],
    atalhos: [{ rotulo: "Ver catálogo de serviços", href: "#/servicos" }],
  },
  {
    id: "escolher-servicos", titulo: "Escolher serviços compatíveis com seu conhecimento",
    resumo: "Comece com um ou dois serviços pequenos, com começo e fim claros. É mais fácil vender algo específico que um perfil que faz tudo.",
    tarefas: ["Escolher até dois serviços do catálogo", "Ler os riscos e limites de cada um", "Descartar o que você só faria com sorte"],
    atalhos: [{ rotulo: "Serviços para iniciantes", href: "#/servicos?nivel=iniciante" }],
  },
  {
    id: "laboratorio", titulo: "Construir um laboratório",
    resumo: "Um computador com máquinas virtuais já permite errar sem consequência. Pratique apenas em ambiente seu ou autorizado.",
    tarefas: ["Instalar um virtualizador", "Criar uma rede isolada da rede da casa", "Executar o serviço escolhido do início ao fim", "Quebrar de propósito e recuperar"],
    atalhos: [{ rotulo: "Virtualização", href: "#/servico/virtualizacao" }],
  },
  {
    id: "portfolio", titulo: "Criar um portfólio",
    resumo: "Três casos bem explicados bastam. Mostre o problema, o que você fez e como provou que funcionou.",
    tarefas: ["Escrever três casos de laboratório", "Remover dados reais, endereços e senhas", "Publicar em página ou repositório", "Pedir a alguém para ler e apontar o que não entendeu"],
    atalhos: [{ rotulo: "Modelo de relatório técnico", href: "#/modelo/relatorio-tecnico" }],
  },
  {
    id: "descricao", titulo: "Elaborar uma descrição profissional",
    resumo: "Diga quem você ajuda, com qual problema e que resultado entrega. Evite listar vinte ferramentas.",
    tarefas: ["Escrever duas frases: para quem e qual resultado", "Citar um caso do portfólio", "Preparar versão em inglês, se for buscar cliente fora", "Conferir se tudo que está escrito é verdade"],
    atalhos: [],
  },
  {
    id: "cadastro", titulo: "Cadastrar-se nas plataformas",
    resumo: "Duas plataformas bem cuidadas rendem mais que oito abandonadas. Compare taxas e regras antes.",
    tarefas: ["Comparar de duas a quatro plataformas", "Ler taxa, saque e regra de pagamento", "Criar conta com senha única e MFA", "Completar o perfil com o portfólio"],
    atalhos: [{ rotulo: "Diretório", href: "#/plataformas" }, { rotulo: "Comparador", href: "#/comparador" }],
  },
  {
    id: "oportunidades", titulo: "Identificar oportunidades legítimas",
    resumo: "Projeto bom tem objetivo claro, cliente identificável e pagamento pela plataforma. Pressa e segredo são maus sinais.",
    tarefas: ["Ler o anúncio inteiro duas vezes", "Conferir histórico e avaliações do cliente", "Passar o anúncio pela verificação de sinais de alerta", "Recusar o que falhar"],
    atalhos: [{ rotulo: "Avaliar um pedido", href: "#/seguranca" }],
  },
  {
    id: "propostas", titulo: "Elaborar propostas comerciais",
    resumo: "Mostre que entendeu o problema antes de falar de você. Uma boa pergunta vale mais que um texto padrão.",
    tarefas: ["Abrir com o problema do cliente, nas suas palavras", "Citar um caso parecido", "Fazer uma ou duas perguntas técnicas", "Dizer o próximo passo"],
    atalhos: [{ rotulo: "Gerador de proposta", href: "#/proposta" }],
  },
  {
    id: "escopo", titulo: "Definir escopo",
    resumo: "Escopo é o que está dentro, o que está fora e como se sabe que terminou. Use quantidades.",
    tarefas: ["Escrever o que está incluído, com números", "Escrever o que não está incluído", "Definir critério de aceite", "Combinar como mudanças serão tratadas"],
    atalhos: [{ rotulo: "Checklist de levantamento", href: "#/modelo/levantamento-tecnico" }, { rotulo: "Modelo de SOW", href: "#/modelo/sow" }],
  },
  {
    id: "preco", titulo: "Calcular preço",
    resumo: "O preço precisa pagar também as horas que ninguém vê: conversa, estudo, proposta e imposto.",
    tarefas: ["Preencher a calculadora com seus números", "Estimar horas por tarefa e somar uma folga", "Descontar taxa da plataforma", "Consultar um profissional de contabilidade sobre tributos"],
    atalhos: [{ rotulo: "Calculadora de hora técnica", href: "#/calculadora" }],
  },
  {
    id: "contratacao", titulo: "Formalizar a contratação",
    resumo: "Nada começa sem aceite por escrito. Em teste de segurança, nada começa sem autorização assinada.",
    tarefas: ["Obter o aceite por escrito", "Assinar contrato e confidencialidade, se houver", "Em testes de segurança, assinar RoE e autorização", "Confirmar o depósito ou a custódia"],
    atalhos: [{ rotulo: "Autorização para testes", href: "#/modelo/autorizacao-testes" }, { rotulo: "Rules of Engagement", href: "#/modelo/roe" }],
  },
  {
    id: "execucao", titulo: "Executar o serviço",
    resumo: "Trabalhe em ambiente separado por cliente, com o menor acesso possível, e registre o que fizer.",
    tarefas: ["Receber credenciais próprias e temporárias", "Confirmar o backup antes de mudar algo", "Registrar horas e ações", "Avisar cedo quando algo sair do previsto"],
    atalhos: [{ rotulo: "Controle de horas", href: "#/modelo/controle-horas" }, { rotulo: "Checklist de onboarding", href: "#/modelo/onboarding" }],
  },
  {
    id: "entrega", titulo: "Documentar e entregar",
    resumo: "A entrega é o que o cliente consegue usar sem você. Documento claro também reduz chamado depois.",
    tarefas: ["Conferir cada entregável com o escopo", "Escrever o guia de uso ou relatório", "Apresentar em uma conversa curta", "Obter o termo de aceite", "Pedir a revogação dos seus acessos"],
    atalhos: [{ rotulo: "Checklist de entrega", href: "#/modelo/entrega" }, { rotulo: "Termo de aceite", href: "#/modelo/termo-aceite" }],
  },
  {
    id: "avaliacao", titulo: "Solicitar avaliação do cliente",
    resumo: "Peça logo depois do aceite, enquanto o resultado está fresco. Nunca compre nem invente avaliação.",
    tarefas: ["Pedir avaliação na plataforma", "Perguntar o que poderia ter sido melhor", "Pedir permissão antes de citar o cliente", "Atualizar o portfólio, sem dados sigilosos"],
    atalhos: [],
  },
  {
    id: "carteira", titulo: "Construir uma carteira de clientes",
    resumo: "Cliente que volta custa menos que cliente novo. Constância e boa comunicação fazem mais que desconto.",
    tarefas: ["Oferecer um próximo passo útil, sem empurrar", "Marcar um contato para daqui a 60 dias", "Evitar depender de um único cliente", "Rever o preço a cada semestre"],
    atalhos: [{ rotulo: "Recalcular hora técnica", href: "#/calculadora" }],
  },
];
