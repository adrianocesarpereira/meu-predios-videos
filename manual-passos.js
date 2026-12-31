// Passo a passo escrito dos vídeos. Cada assunto: [segundo em que começa no vídeo, título, passos].
// Mudou um vídeo? Atualize aqui também.
export const PASSOS = {
  porteiro: [
    [9, "Entrar no aplicativo", [
      "Abra o Meu Prédios no celular. Toque no campo do e-mail.",
      "Escreva o seu e-mail. Depois, escreva a sua senha.",
      "Depois, toque em Entrar.",
    ]],
    [22, "A tela inicial", [
      "Esta é a sua tela inicial. Aqui você vê o resumo do dia.",
      "Embaixo ficam os botões principais: Painel, Avisos, Interfone e Mensagens.",
      "Tocando em Mais, aparecem todas as outras telas.",
      "Se a letra estiver pequena, toque em Letra grande.",
    ]],
    [41, "Chamar um apartamento", [
      "Chegou uma visita? Abra o Interfone e toque em Chamar apartamento.",
      "Escolha o apartamento e escreva o nome da pessoa.",
      "Se quiser, tire uma foto. Depois, toque em Chamar agora.",
      "O morador recebe o aviso no celular. A resposta aparece aqui, na hora.",
      "Só abra se estiver Liberado. Quando a pessoa entrar, toque em Confirmar entrada.",
    ]],
    [67, "Visita que chamou pelo QR Code do portão", [
      "No portão existe uma plaquinha com QR Code. O visitante chama o morador por ela.",
      "Para ver quem já foi liberado, toque em Mais e depois em Visitantes.",
      "Confira a foto e o documento da pessoa. Se estiver certo, toque em Confirmar entrada.",
    ]],
    [85, "Visita com código e saída", [
      "Se a visita já tem um código, digite aqui e toque em Registrar entrada. Ou use Ler QR Code.",
      "Aqui embaixo estão os carros, as entregas e os funcionários esperados. A diarista só entra no dia marcado.",
      "Quando a visita for embora, toque em Registrar saída.",
    ]],
    [104, "Chegou uma encomenda", [
      "Toque em Mais e depois em Encomendas.",
      "Toque em Registrar encomenda.",
      "Tire a foto da etiqueta. O aplicativo faz a leitura sozinho.",
      "Confira o apartamento e o nome.",
      "Agora toque em Registrar e avisar morador. Ele é avisado na hora.",
    ]],
    [124, "Entregar a encomenda", [
      "Quando o morador vier buscar, toque em Registrar retirada.",
      "Digite o código que o morador mostrar e o nome de quem retirou.",
      "Toque em Confirmar retirada. Pronto, ficou guardado no histórico.",
    ]],
    [139, "De quem é este carro?", [
      "Toque em Mais e depois em Garagem.",
      "Digite a placa, o número da garagem ou o apartamento.",
      "O aplicativo mostra de quem é o carro.",
    ]],
    [151, "Mensagens", [
      "Em Mensagens, você conversa com o síndico e com os moradores.",
      "Escreva aqui embaixo e toque em Enviar.",
    ]],
    [161, "Alerta de emergência", [
      "Se um morador pedir ajuda, aparece um alerta vermelho na sua tela.",
      "Veja o nome e o apartamento. Toque em Estou indo e vá ajudar.",
      "Se for grave, chame ajuda. Ambulância: 192. Bombeiros: 193. Polícia: 190.",
    ]],
    [182, "Ponto, tarefas e escala", [
      "Em Ponto, registre a sua entrada e a sua saída.",
      "Em Tarefas, veja o que fazer hoje e toque em Marcar como feito.",
      "Em Equipe e escala, veja quem trabalha em cada dia.",
      "Em Troca de turno, peça para trocar com um colega. O síndico precisa aprovar.",
    ]],
    [201, "Passagem de plantão", [
      "No fim do turno, toque em Registrar passagem.",
      "Escreva o que aconteceu e o que ficou para fazer.",
      "Toque em Salvar. O colega que entra confirma que recebeu.",
    ]],
    [215, "As outras telas", [
      "Em Avisos, leia os comunicados e toque em Li e estou ciente.",
      "Em Chamados, avise quando algo estiver quebrado no prédio.",
      "Em Achados e perdidos, registre um objeto que alguém encontrou.",
      "No botão Mais também estão a Agenda, as Assembleias, os Documentos e o seu perfil.",
    ]],
    [235, "Ficou com dúvida?", [
      "O bonequinho do Meu Prédios fica no canto da tela. É só tocar nele.",
      "Pergunte escrevendo ou falando. A resposta vem na hora.",
    ]],
  ],
  morador: [
    [9, "Entrar no aplicativo", [
      "É a sua primeira vez? Toque em Criar conta e use o código que o síndico passou.",
      "Preencha os seus dados e espere o síndico aprovar.",
      "Já tem conta? Escreva o e-mail e a senha, e toque em Entrar.",
    ]],
    [25, "A tela inicial", [
      "Esta é a tela inicial. Cada botão grande faz uma coisa.",
      "A bolinha vermelha mostra que tem novidade.",
      "A letra está pequena? Toque no A com o sinal de mais, lá em cima.",
      "Pronto, ficou maior. Para voltar, toque de novo.",
    ]],
    [43, "Alguém chamou no portão", [
      "Quando chega uma visita, o seu celular avisa. Aparece quem está no portão.",
      "Veja a foto e o nome. Se você não conhece, toque em Recusar.",
      "Se você conhece a pessoa, toque em Liberar. O porteiro é avisado na hora.",
    ]],
    [60, "Avisar uma visita antes", [
      "Já sabe quem vem? Toque em Liberar visita.",
      "Depois, toque em Autorizar visitante.",
      "Escreva o nome, escolha o dia e o período.",
      "Toque em Gerar QR Code. A visita mostra esse código na portaria.",
    ]],
    [78, "Carro, entrega e diarista", [
      "Chamou um carro ou pediu uma entrega? Toque em Espero carro ou entrega.",
      "Escolha o que você espera e avise a portaria. Vale por uma hora.",
      "A diarista ou a babá você cadastra uma vez só, com os dias e os horários.",
    ]],
    [95, "Minhas encomendas", [
      "Chegou encomenda? Toque em Minhas encomendas.",
      "Mostre este código na portaria e retire o seu pacote.",
    ]],
    [103, "Falar com a portaria e os vizinhos", [
      "Toque em Falar com a portaria.",
      "Para proteger as suas conversas, o aplicativo pede uma senha de 4 números, chamada PIN. Você cria no primeiro uso.",
      "Escreva a sua mensagem e toque em Enviar.",
      "Você também pode falar com o síndico e com outro apartamento.",
    ]],
    [124, "Pedir um conserto", [
      "Algo quebrou? Toque em Pedir conserto e depois em Abrir chamado.",
      "Conte o que está acontecendo e onde é.",
      "Se puder, mande uma foto. Ajuda muito.",
      "Toque em Abrir chamado. Você acompanha tudo por aqui.",
    ]],
    [145, "Reservar o salão", [
      "Toque em Reservar salão. No calendário, veja os dias livres.",
      "Escolha o salão ou a quadra e toque em Reservar.",
      "Informe o dia e o horário, aceite as regras e confirme.",
    ]],
    [161, "Ver os avisos do prédio", [
      "Toque em Ver avisos para ler os recados do síndico.",
      "Depois de ler, toque em Li e estou ciente.",
    ]],
    [170, "Meu apartamento e minha garagem", [
      "Em Meu apartamento, estão as pessoas que moram com você. Para incluir alguém, toque em Adicionar pessoa.",
      "Em Minha garagem, cadastre o seu carro ou a sua moto.",
      "Tire a foto da placa. O aplicativo faz a leitura sozinho. Depois, digite o número da garagem.",
    ]],
    [188, "Pagar o condomínio", [
      "Toque em Pagar condomínio e escolha o mês.",
      "Toque em Boleto para abrir o boleto. Ou toque em PIX para copiar o código.",
      "Depois, pague no aplicativo do seu banco. O Meu Prédios nunca pede a senha do seu banco.",
    ]],
    [204, "Emergência", [
      "Precisa de ajuda? Toque no botão vermelho, Emergência.",
      "Toque em Sim, pedir ajuda. A portaria, o síndico e quem mora com você são avisados.",
      "Aqui também dá para ligar para a ambulância, os bombeiros ou a polícia.",
    ]],
    [220, "As outras telas", [
      "Toque em Mais para ver todo o resto.",
      "Em Eventos e convites, você faz a lista da sua festa e manda um link só.",
      "Em Livro de ocorrências, você conta um problema, como barulho.",
      "Em Enquetes e Assembleias, você dá o seu voto.",
      "Tem ainda Classificados, Achados e perdidos, Documentos, e Água e gás.",
    ]],
    [243, "Ficou com dúvida?", [
      "O bonequinho do Meu Prédios fica no canto da tela. É só tocar nele.",
      "Pergunte escrevendo ou falando. A resposta vem na hora.",
    ]],
  ],
  sindico: [
    [10, "A tela inicial", [
      "Entre com o seu e-mail e a sua senha. Esta é a tela inicial.",
      "Aqui em cima aparece o que precisa da sua atenção.",
      "Nos números, você vê avisos, chamados, encomendas e reservas.",
      "No botão Mais estão todas as telas do síndico.",
    ]],
    [28, "Montar o prédio", [
      "Comece por Unidades e moradores. Toque em Montar estrutura do prédio.",
      "Diga se é um prédio, se tem blocos ou se são casas. O aplicativo cria todos os apartamentos de uma vez.",
    ]],
    [42, "Aprovar os moradores", [
      "Quando alguém cria a conta, o pedido aparece em Pedidos de acesso.",
      "Confira quem é a pessoa e escolha o apartamento dela.",
      "Se você não conhece a pessoa, toque em Recusar.",
      "Se está tudo certo, toque em Aprovar. Só depois disso a pessoa vê os dados do prédio.",
    ]],
    [62, "O código para convidar", [
      "Em Condomínio e marca, você coloca o nome, o logo e a cor do prédio.",
      "Aqui embaixo está o código do condomínio. Copie e mande para os moradores.",
    ]],
    [74, "Quem abre o portão?", [
      "Nesta mesma tela, escolha quem abre o portão.",
      "Se o prédio tem porteiro, escolha O porteiro. Se não tem, escolha O morador, pelo interfone.",
      "Se o porteiro fica só uma parte do dia, escolha Os dois.",
    ]],
    [89, "A plaquinha do portão", [
      "Abra o Interfone e baixe a plaquinha com o QR Code do seu prédio.",
      "Imprima e coloque no portão. A visita aponta o celular e chama o morador.",
      "Cada prédio tem a sua plaquinha, e só o síndico pode baixar. Teste antes de fixar.",
    ]],
    [107, "Mandar um aviso", [
      "Em Comunicados, toque em Novo comunicado.",
      "Escreva o título e o recado.",
      "Não sabe como escrever? O botão Melhorar com IA ajuda você.",
      "Toque em Publicar comunicado. Todos recebem, e você vê quem já leu.",
    ]],
    [127, "Responder os chamados", [
      "Em Chamados, estão os pedidos de conserto. Toque em um deles.",
      "Quando começar o serviço, toque em Em andamento. Quando acabar, toque em Resolvido.",
      "Você também pode escrever um comentário para o morador.",
    ]],
    [142, "Reservas e assembleias", [
      "Em Reservas, use Nova área para cadastrar o salão, a churrasqueira ou a quadra.",
      "Os pedidos ficam em Aguardando aprovação. Toque em Aprovar ou em Recusar.",
      "Em Assembleias, você marca a reunião e os moradores votam pelo celular.",
      "Em Enquetes, você pede a opinião de todos.",
    ]],
    [163, "O dinheiro do prédio", [
      "Em Financeiro, você vê o que entrou, o que saiu e o que falta pagar.",
      "Para lançar uma conta, toque em Novo lançamento.",
      "Anexe a foto da nota e toque em Preencher com IA. Confira tudo e salve.",
      "No fim do mês, baixe o balancete em PDF.",
    ]],
    [183, "As taxas do condomínio", [
      "Em Taxas condominiais, toque em Gerar taxas do mês. O aplicativo cria a taxa de cada apartamento.",
      "Em cada uma, toque em Editar para colocar o boleto e o PIX, e para marcar como pago.",
    ]],
    [197, "A equipe do prédio", [
      "Em Funcionários, cadastre o porteiro, o zelador e a limpeza.",
      "Em Equipe e escala, monte os dias e os horários de cada um.",
      "Em Tarefas, diga o que cada um precisa fazer.",
      "Em Ponto e em Troca de turno, você acompanha e aprova.",
    ]],
    [216, "Manutenção e fornecedores", [
      "Em Manutenção, cadastre o elevador, os extintores e a caixa d'água.",
      "O aplicativo avisa antes de vencer. Depois do serviço, toque em Marcar como feito.",
      "Em Fornecedores, guarde o telefone das empresas de confiança.",
    ]],
    [232, "Segurança", [
      "Em Registro de atividades, você vê quem entrou e quem mudou alguma coisa. Ninguém apaga esse registro.",
      "Proteja a sua conta: na tela inicial, toque em Ativar agora e ligue a verificação em duas etapas.",
      "Nunca passe a sua senha para outra pessoa.",
    ]],
    [250, "Ficou com dúvida?", [
      "O bonequinho do Meu Prédios fica no canto da tela. É só tocar nele.",
      "Pergunte escrevendo ou falando. Ele também ajuda a escrever avisos e a resumir o mês.",
    ]],
  ],
  administrador: [
    [10, "Todos os prédios em uma tela", [
      "Entre com o seu e-mail e a sua senha. Esta é a tela Meus prédios.",
      "Aqui estão todos os prédios da sua administradora.",
      "O cartão laranja precisa de atenção. O cartão verde está em dia.",
      "Em cada cartão você vê as unidades, os chamados e quantos estão em atraso.",
    ]],
    [30, "Achar um prédio", [
      "Tem muitos prédios? Escreva o nome ou a cidade.",
      "Você também pode filtrar por situação ou por gerente.",
    ]],
    [38, "Cadastrar um prédio novo", [
      "Toque em Novo condomínio.",
      "Escreva o nome do prédio, a cidade e os dados do síndico.",
      "Escolha o pacote e o gerente que vai cuidar dele.",
      "Toque em Cadastrar condomínio. Pronto, ele já entra na sua lista.",
    ]],
    [58, "Cadastrar muitos de uma vez", [
      "Se você tem uma lista grande, toque em Importar planilha.",
      "Baixe o modelo, preencha no computador e envie aqui.",
    ]],
    [68, "Contratos", [
      "Em cada prédio, guarde o contrato. Toque no botão do contrato.",
      "Coloque o início, o fim, o valor por mês e o arquivo em PDF.",
      "Quando o contrato estiver perto de vencer, o aplicativo avisa no cartão.",
    ]],
    [83, "A sua equipe", [
      "Toque em Equipe para incluir quem trabalha com você.",
      "Coloque o nome, o e-mail e o papel. O responsável vê tudo. O gerente vê só os prédios dele.",
      "Para passar prédios a outro gerente, marque os prédios nesta lista.",
    ]],
    [100, "Entrar em um prédio", [
      "Para cuidar de um prédio, toque em Abrir prédio.",
      "Lá em cima aparece sempre em qual prédio você está.",
      "Para mudar, toque em Trocar e escolha o outro.",
      "Confira sempre o nome antes de lançar uma conta ou mandar um aviso.",
    ]],
    [117, "O que fazer dentro do prédio", [
      "Dentro do prédio, você tem as mesmas telas do síndico. Toque em Mais.",
      "Em Unidades e moradores, você aprova quem pediu acesso.",
      "Em Comunicados, você manda avisos para o prédio todo.",
      "Em Chamados, você acompanha os consertos.",
    ]],
    [135, "As contas de cada prédio", [
      "Em Financeiro, veja o que entrou, o que saiu e o que falta pagar.",
      "Use Novo lançamento para cada conta. As contas de um prédio não se misturam com as do outro.",
      "Em Taxas condominiais, gere as taxas do mês e coloque o boleto e o PIX.",
      "Baixe o balancete em PDF para prestar contas.",
    ]],
    [156, "Equipe, manutenção e portão", [
      "Em Funcionários, cadastre a equipe de cada prédio.",
      "Em Manutenção, veja o que está para vencer.",
      "Em Condomínio e marca, escolha quem abre o portão daquele prédio.",
    ]],
    [168, "Segurança", [
      "A sua conta abre vários prédios. Por isso, toque em Ativar agora e ligue a verificação em duas etapas.",
      "Cada pessoa da equipe deve ter a própria conta. Nunca divida a senha.",
      "No Registro de atividades, você vê quem mudou alguma coisa.",
    ]],
    [186, "Ficou com dúvida?", [
      "O bonequinho do Meu Prédios fica no canto da tela. É só tocar nele.",
      "Pergunte escrevendo ou falando. A resposta vem na hora.",
    ]],
  ],
  vizinhos: [
    [8, "Vender uma TV", [
      "Toque em Mais. Depois, toque em Classificados.",
      "Toque no botão Anunciar.",
      "Tire uma foto da TV. Pode colocar até cinco fotos.",
      "Escolha o tipo, escreva o nome do produto e coloque o preço.",
      "Confira o seu telefone e toque em Salvar.",
      "Pronto! O seu anúncio já aparece para os vizinhos.",
    ]],
    [34, "Comprar de um vizinho", [
      "Os vizinhos veem a foto e o preço.",
      "Gostou? É só tocar em WhatsApp. A mensagem já vai pronta.",
    ]],
    [44, "Já vendeu?", [
      "Então, toque no botão Já vendi. O anúncio sai da lista.",
    ]],
    [50, "Indicar um profissional", [
      "O pintor foi bom? Conte para os vizinhos! Toque em Mais. Depois, toque em Indicações.",
      "Toque em Indicar alguém.",
      "Escreva o nome e o telefone do profissional.",
      "Dê a sua nota e conte como foi o serviço.",
      "Toque no quadradinho, se ele autorizou passar o contato. Depois, toque em Salvar.",
    ]],
    [75, "Precisou de alguém?", [
      "Precisa de um chaveiro? Escolha Chaveiro e veja quem os vizinhos já usaram.",
      "Veja a nota, leia os comentários e toque em Ligar.",
    ]],
  ],
  funcionarios: [
    [8, "Entrar no aplicativo", [
      "Abra o Meu Prédios. Use o mesmo e-mail que o síndico cadastrou.",
      "Escreva a sua senha e toque em Entrar.",
    ]],
    [17, "Conheça as suas telas", [
      "A letra está pequena? Toque no A com o sinal de mais, lá em cima.",
      "Pronto, ficou maior. Para voltar, toque de novo.",
      "Embaixo ficam os botões principais. Em Mais, você encontra as outras telas.",
    ]],
    [33, "Bater o ponto", [
      "Chegou para trabalhar? Em Ponto, toque em Registrar entrada.",
      "Na hora de ir embora, toque em Registrar saída.",
      "O horário fica guardado e não dá para mudar depois. Por isso, toque só na hora certa.",
    ]],
    [49, "As suas tarefas", [
      "Se o síndico passou tarefas para você, elas aparecem em Tarefas.",
      "Terminou? Toque em Marcar como feito e depois em Salvar.",
    ]],
    [59, "Ver a escala", [
      "Toque em Mais e depois em Equipe e escala.",
      "Toque em um dia para ver quem trabalha e em qual horário.",
    ]],
    [68, "Trocar de turno", [
      "Precisa trocar o dia com um colega? Em Troca de turno, toque em Pedir troca.",
      "Escolha o seu turno e o do colega. A troca só vale depois que o síndico aprovar.",
    ]],
    [81, "Passagem de plantão", [
      "No fim do turno, abra Passagem de plantão e toque em Registrar passagem.",
      "Escreva o que aconteceu e o que ficou para fazer.",
      "Toque em Salvar. O colega que entra confirma que recebeu.",
    ]],
    [96, "Só para a zeladoria: chamados", [
      "Agora, uma parte só para quem é da zeladoria. Em Chamados, estão os pedidos de conserto.",
      "Toque em um chamado para ver o que aconteceu e onde é.",
      "Quando o conserto acabar, toque em Resolvido.",
    ]],
    [111, "Só para a zeladoria: manutenção", [
      "Em Manutenção, veja o que está para vencer, como o elevador e os extintores.",
    ]],
    [118, "Só para a zeladoria: água e gás", [
      "Em Água e gás, tire a foto do medidor de cada apartamento.",
      "Confira o número e toque em Salvar.",
    ]],
  ],
};
