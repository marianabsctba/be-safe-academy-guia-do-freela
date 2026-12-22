import { CAMPOS, montarProposta } from "../nucleo/proposta";
import type { Modelo } from "./tipos";

const propostaEmBranco = montarProposta(Object.fromEntries(CAMPOS.map((campo) => [campo.id, `[${campo.rotulo.toLowerCase()}]`])));

export const MODELOS: Modelo[] = [
  {
    id: "proposta-comercial", nome: "Proposta comercial", contratual: true,
    descricao: "Estrutura para apresentar serviço, preço e condições. O gerador monta esta versão a partir de campos.",
    texto: propostaEmBranco,
  },
  {
    id: "sow", nome: "Statement of Work (SOW)", contratual: true,
    descricao: "Detalha o trabalho depois que a proposta foi aceita.",
    texto: `# Statement of Work (SOW)
Contratante: [nome e CNPJ ou CPF]
Contratado: [nome e CNPJ ou CPF]
Referência: [proposta e data]

## 1. Objetivo
[Resultado que o contratante espera]

## 2. Escopo do trabalho
- [Atividade, com quantidade]
- [Atividade, com quantidade]

## 3. Fora do escopo
- [Atividade não incluída]

## 4. Entregáveis
- [Entregável, formato e idioma]

## 5. Marcos e prazos
- Marco 1: [descrição], até [data], [valor ou percentual]
- Marco 2: [descrição], até [data], [valor ou percentual]

## 6. Premissas e dependências
- Acessos entregues até [data]. Atraso nesta etapa move os prazos na mesma medida.
- [Outra dependência]

## 7. Responsabilidades
- Contratante: [contato técnico, backup, janelas]
- Contratado: [execução, registro, comunicação]

## 8. Critérios de aceite
- [Critério que possa ser verificado]
- O contratante tem [número] dias úteis para aceitar ou apontar divergências.

## 9. Controle de mudanças
Qualquer pedido fora deste escopo será descrito por escrito, com prazo e valor, e só começa após aprovação das duas partes.

## 10. Valores e pagamento
[Valor total, moeda, parcelas e forma de pagamento]

## 11. Confidencialidade e dados pessoais
[Referência ao acordo de confidencialidade e aos papéis na LGPD]

## Assinaturas
Contratante: ______________________ Data: ____/____/______
Contratado: ______________________ Data: ____/____/______`,
  },
  {
    id: "levantamento-tecnico", nome: "Checklist de levantamento técnico", contratual: false,
    descricao: "Perguntas para fazer antes de dar preço.",
    texto: `# Checklist de levantamento técnico
Cliente: [nome]
Data: [data]
Entrevistados: [nomes e funções]

## Negócio
[ ] Qual problema motivou o pedido?
[ ] O que acontece se nada for feito?
[ ] Existe prazo externo, como auditoria ou contrato?
[ ] Quem aprova e quem paga?

## Ambiente
[ ] Quantidade de usuários, servidores, redes e unidades
[ ] Sistemas operacionais, versões e nuvem
[ ] Sistemas críticos e horários de uso
[ ] Diagrama e inventário existentes
[ ] Fornecedores com acesso

## Segurança e continuidade
[ ] Existe backup? Quando foi testado?
[ ] Há dados pessoais ou sensíveis?
[ ] Já houve incidente?
[ ] Quais normas ou leis se aplicam?

## Execução
[ ] Como será o acesso: remoto, presencial, VPN
[ ] Janelas de manutenção
[ ] Contato técnico e contato de emergência
[ ] Ambiente de homologação

## Conclusão
[ ] Escopo confirmado por escrito
[ ] Itens fora do escopo registrados
[ ] Riscos informados ao cliente`,
  },
  {
    id: "onboarding", nome: "Checklist de onboarding", contratual: false,
    descricao: "O que resolver entre o aceite e o primeiro dia de trabalho.",
    texto: `# Checklist de onboarding do cliente
Cliente: [nome]
Início: [data]

## Formalização
[ ] Proposta aceita por escrito
[ ] Contrato ou SOW assinado
[ ] Confidencialidade assinada
[ ] Entrada paga ou valor em custódia

## Pessoas e comunicação
[ ] Contato técnico, comercial e de emergência
[ ] Canal oficial e horário
[ ] Frequência de relato
[ ] Quem aprova mudanças

## Acessos
[ ] Conta nominal criada, com MFA
[ ] Permissão mínima para a tarefa
[ ] Data de expiração definida
[ ] Segredos recebidos por canal seguro

## Preparação do profissional
[ ] Máquina virtual ou perfil exclusivo deste cliente
[ ] Cofre de senhas separado
[ ] Pasta cifrada
[ ] Controle de horas iniciado

## Antes da primeira mudança
[ ] Backup confirmado pelo cliente
[ ] Plano de retorno escrito
[ ] Janela aprovada`,
  },
  {
    id: "roe", nome: "Rules of Engagement (RoE)", contratual: true,
    descricao: "Regras de um teste de segurança autorizado: o que pode, quando e quem avisar.",
    texto: `# Rules of Engagement (RoE)
Contratante: [nome e CNPJ]
Executor: [nome e documento]
Período autorizado: de [data e hora] a [data e hora], fuso [fuso]

## 1. Objetivo do teste
[Pergunta que o teste deve responder]

## 2. Alvos autorizados
- [Domínio, endereço IP, aplicativo ou conta, com a comprovação de propriedade]

## 3. Alvos proibidos
- [Sistemas de terceiros, produção crítica, outros]

## 4. Tipo de teste e contas
- Conhecimento prévio: [nenhum, parcial ou total]
- Contas de teste: [perfis fornecidos]

## 5. Atividades permitidas
- [Atividade aprovada]

## 6. Atividades proibidas
- Negação de serviço
- Engenharia social, salvo autorização específica
- Alteração, exclusão ou extração de dados reais além do mínimo para comprovar a falha
- Persistência após o período autorizado
- [Outra restrição]

## 7. Origem dos testes
- Endereços IP do executor: [endereços]

## 8. Comunicação
- Contato técnico: [nome e telefone]
- Contato de emergência 24 h: [nome e telefone]
- Falha crítica será comunicada em até [número] horas.

## 9. Critérios de parada
O teste para imediatamente se houver indisponibilidade, sinal de invasão por terceiros, acesso inesperado a dados pessoais ou pedido do contratante.

## 10. Tratamento das evidências
- Armazenamento cifrado, acesso restrito e exclusão em [número] dias após o aceite.

## 11. Autorização de terceiros
[Provedor de nuvem, hospedagem ou parceiros, com a autorização ou política aplicável]

## Assinaturas
Contratante, com poder para autorizar: ______________________ Data: ____/____/______
Executor: ______________________ Data: ____/____/______`,
  },
  {
    id: "autorizacao-testes", nome: "Autorização para testes de segurança", contratual: true,
    descricao: "Documento assinado pelo dono do alvo. Sem ele, não há teste.",
    texto: `# Autorização para testes de segurança
Eu, [nome completo], [cargo], documento [número], representante legal ou pessoa com poderes para autorizar em nome de [empresa], CNPJ [número], autorizo [profissional], documento [número], a realizar testes de segurança nas condições abaixo.

## Alvos autorizados
- [Domínio, endereço IP, aplicativo ou conta]

## Período
De [data e hora] a [data e hora], fuso [fuso].

## Condições
- Os testes seguem as Rules of Engagement de [data], que fazem parte desta autorização.
- Declaro que os alvos pertencem à empresa ou que há autorização dos terceiros responsáveis, anexada.
- Estou ciente de que testes podem causar instabilidade e confirmo a existência de backup.
- Esta autorização não alcança sistemas, contas ou dados fora da lista acima.
- A autorização pode ser revogada a qualquer momento, por escrito, com efeito imediato após o recebimento.

## Contato de emergência
[Nome, telefone e e-mail]

## Assinaturas
Autorizante: ______________________ Data: ____/____/______
Profissional: ______________________ Data: ____/____/______`,
  },
  {
    id: "relatorio-tecnico", nome: "Relatório técnico", contratual: false,
    descricao: "Para quem vai corrigir ou manter o que foi feito.",
    texto: `# Relatório técnico
Cliente: [nome]
Serviço: [descrição]
Autor: [nome]
Versão e data: [versão], [data]
Classificação: Confidencial

## 1. Resumo
[Três a cinco linhas: o que foi feito, o que foi encontrado e o que fazer primeiro]

## 2. Escopo e período
- [Sistemas avaliados ou alterados]
- [Datas e horários]

## 3. Método
[Normas, guias e ferramentas, com versão]

## 4. Achados ou atividades
Repita este bloco para cada item.
- Título: [nome curto]
- Severidade: [crítica, alta, média, baixa ou informativa] e CVSS, se couber
- Onde: [sistema, endereço ou arquivo]
- Descrição: [o que é]
- Evidência: [referência no registro de evidências, sem dados pessoais]
- Impacto: [o que pode acontecer com o negócio]
- Recomendação: [ação concreta]
- Situação: [aberto, corrigido ou aceito]

## 5. Limitações
- [O que não foi avaliado e por quê]
- O resultado reflete o ambiente na data do trabalho.

## 6. Próximos passos
- [Ação, responsável e prazo sugerido]

## Anexos
- [Registros, configurações e hashes]`,
  },
  {
    id: "relatorio-executivo", nome: "Relatório executivo", contratual: false,
    descricao: "Uma ou duas páginas para quem decide o orçamento.",
    texto: `# Relatório executivo
Cliente: [nome]
Assunto: [serviço]
Data: [data]

## O que foi avaliado
[Duas frases, sem sigla]

## Conclusão
[A resposta direta à pergunta do cliente]

## Principais riscos
- [Risco em linguagem de negócio, com possível efeito em receita, operação ou reputação]
- [Risco]
- [Risco]

## O que já está bom
- [Ponto positivo comprovado]

## Decisões necessárias
- [Decisão, responsável, prazo e estimativa de custo ou esforço]

## Plano sugerido
- Até 30 dias: [ações]
- Até 90 dias: [ações]
- Até 180 dias: [ações]

## Limites desta avaliação
[O que não foi coberto]`,
  },
  {
    id: "termo-aceite", nome: "Termo de aceite", contratual: true,
    descricao: "Registra que a entrega foi recebida e conferida.",
    texto: `# Termo de aceite
Contratante: [nome e documento]
Contratado: [nome e documento]
Referência: [SOW ou proposta, com data]

## Entregáveis recebidos
- [Entregável, versão e data de entrega]

## Conferência
- [Critério de aceite]: [atendido, atendido com ressalva ou não atendido]

## Ressalvas e pendências
- [Item, responsável e prazo] ou nenhuma

## Acessos
- Acessos do contratado revogados em [data], por [responsável].

## Declaração
O contratante declara que recebeu e conferiu os entregáveis acima e que eles atendem aos critérios combinados, observadas as ressalvas registradas.

## Assinaturas
Contratante: ______________________ Data: ____/____/______
Contratado: ______________________ Data: ____/____/______`,
  },
  {
    id: "controle-horas", nome: "Controle de horas", contratual: false,
    descricao: "Registro simples para cobrar por hora e melhorar suas estimativas.",
    texto: `# Controle de horas
Cliente: [nome]
Projeto: [nome]
Mês: [mês e ano]
Teto aprovado: [número] horas

## Registros
Repita uma linha por período.
- [data] | [início] às [fim] | [total] h | [atividade] | Faturável: [sim ou não]
- [data] | [início] às [fim] | [total] h | [atividade] | Faturável: [sim ou não]
- [data] | [início] às [fim] | [total] h | [atividade] | Faturável: [sim ou não]

## Resumo
- Horas faturáveis: [total]
- Horas não faturáveis: [total]
- Saldo do teto: [total]
- Valor do período: [valor]

## Observações
[Atrasos, bloqueios e mudanças aprovadas]

## Aprovação do cliente
Nome: ______________________ Data: ____/____/______`,
  },
  {
    id: "entrega", nome: "Checklist de entrega", contratual: false,
    descricao: "Última conferência antes de dizer que terminou.",
    texto: `# Checklist de entrega
Cliente: [nome]
Data: [data]

## Conteúdo
[ ] Cada item do escopo foi conferido
[ ] Critérios de aceite testados e registrados
[ ] Documentação lida por outra pessoa
[ ] Versão, data e autor em todos os arquivos

## Segurança
[ ] Nenhuma senha, chave ou dado pessoal desnecessário nos arquivos
[ ] Metadados removidos
[ ] Envio por canal cifrado
[ ] Contas e regras temporárias removidas

## Encerramento
[ ] Apresentação feita ao cliente
[ ] Termo de aceite assinado
[ ] Acessos revogados e confirmados
[ ] Cobrança final enviada
[ ] Dados do cliente apagados ou com data de descarte
[ ] Avaliação solicitada`,
  },
  {
    id: "evidencias", nome: "Registro de evidências", contratual: false,
    descricao: "Para provar o que foi visto, quando e que não foi alterado.",
    texto: `# Registro de evidências
Caso ou projeto: [identificação]
Responsável: [nome]
Fuso usado: UTC [ajuste]

## Evidência 1
- Identificador: [EV-001]
- Descrição: [o que é]
- Origem: [sistema, usuário ou equipamento]
- Data e hora da coleta: [data e hora]
- Coletado por: [nome]
- Método e ferramenta: [ferramenta e versão]
- SHA-256: [hash]
- Local de guarda: [local cifrado]
- Observações: [condições da coleta]

## Movimentações
Repita uma linha por transferência.
- [data e hora] | De: [nome] | Para: [nome] | Motivo: [motivo] | Hash conferido: [sim ou não]

## Descarte
- Data: [data]
- Método: [método]
- Autorizado por: [nome]`,
  },
];
