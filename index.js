const http = require("http");

const PORT = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Mestre de Mirkwood online.");
}).listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor web ativo na porta ${PORT}`);
});

const {
  Client,
  GatewayIntentBits,
  Partials,
  MessageFlags,
  ContainerBuilder,
  SectionBuilder,
  TextDisplayBuilder,
  MediaGalleryBuilder,
  MediaGalleryItemBuilder,
  ThumbnailBuilder,
  SeparatorBuilder,
  SeparatorSpacingSize,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  StringSelectMenuBuilder,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
  PermissionFlagsBits,
  ChannelType,
  SlashCommandBuilder,
  REST,
  Routes,
  ActivityType
} = require("discord.js");
const fs = require("fs");
const crypto = require("crypto");

const TOKEN = process.env.TOKEN || "MTU3NTMwNDcwNTYwNzg2NDQ0Mw.Gf47EX.k9C09oL4p8M-mdv06XV6nT4ji2oz7Zz5YbGmzI";

const COR_MIRKWOOD = 0x1A4738;
const THUMB_URL = "https://cdn.discordapp.com/attachments/1568443820616589354/1575304171798790339/image-Photoroom_41.png?ex=6b08cbd6&is=6b077a56&hm=fcba3756abca85649ff50e166f3577ffeaed81ccf5b5e95cd3e9127c439ceac8&";
const BANNER_URL = "https://cdn.discordapp.com/attachments/1569814379476680835/1575301513021227130/file_000000004a00820e83b8c12ad18a75db.png?ex=6b08c95c&is=6b0777dc&hm=fd9a6b781e0b2d8bcf49fda7ab0aee9fe31fe8d897d64a84543b58389128daf1&";

const CARGOS = {
  bot: "1575255763977375767",
  familiaReal: "1575261880899997898",
  reiMirkwood: "1575258741442347111",
  rainhaMirkwood: "1575258743644360847",
  principeHerdeiro: "1575258745057841282",
  principe: "1575258746194497609",
  princesa: "1575258750422351912",
  infanteReal: "1575258751592562750",

  conselho: "1575261876789579956",
  conselheiroMor: "1575258756282064966",
  conselheiroReal: "1575258758001590392",
  membroConselho: "1575258759561740481",

  nobreza: "1575261872595140730",
  graoLorde: "1575258760820162580",
  lorde: "1575258761960882233",
  lady: "1575258763127029791",
  herdeiroCasa: "1575258764347580629",
  nobre: "1575258766256115763",
  chancelerReal: "1575258768504004668",
  emissarioCoroa: "1575258770051834019",

  guarda: "1575261868178800710",
  capitaoGuarda: "1575258771297665095",
  comandanteGuarda: "1575258772777996318",
  guardaReal: "1575258776834146517",
  recrutaGuarda: "1575258778021011557",

  povoElfico: "1575261863569133618",
  elfoMirkwood: "1575258779015184508",
  visitante: "1575258781292699688"
};

const CATEGORIAS = {
  portoesReino: "1575259499730706512",
  coroaMirkwood: "1575259507355811982",
  salaoNobreza: "1575259517988511794",
  saloesElfos: "1575259524774764684",
  guardaCoroa: "1575259532391743549",
  trilhasFloresta: "1575259541250248737",
  atendimentoCoroa: "1575259554315247720",
  camaraInterna: "1575259558128123945"
};

const CANAIS = {
  boasVindas: "1575259501580386435",
  decretosReais: "1575259502893207694",
  leisDoReino: "1575259503975338137",
  registroDePersonagem: "1575259505569038349",

  vozDaCorte: "1575259515740495984",
  salaoDoTrono: "1575259509264351363",
  conselhoReal: "1575259511575552032",
  audienciasDaCoroa: "1575259513617915990",

  vozDaNobreza: "1575259523478716607",
  salaoDosLordes: "1575259519150456933",
  assembleiaNobre: "1575259520890839181",
  casasEDominios: "1575259522145063083",

  vozDosElfos: "1575259531603214466",
  conversaDoReino: "1575259526259540121",
  tacaDeThranduil: "1575259528394579968",
  mercadoDaFloresta: "1575259529917243443",

  vozDaGuarda: "1575259539543163025",
  recrutamento: "1575259534220591256",
  ordensDaGuarda: "1575259535306661992",
  patrulhas: "1575259536955146372",

  vozNasTrilhas: "1575259553015275671",
  trilhasDeMirkwood: "1575259548619374704",
  rioDaFloresta: "1575259549936656576",
  rumoresDaFloresta: "1575259551408848986",

  abrirAtendimento: "1575259555921797193",
  atendimentos: "1575259557121364048",

  arquivoReal: "1575259566105567292",
  vozDaAdministracao: "1575259570505515138",
  registrosDoReino: "1575259567523102740",
  salaoDaAdministracao: "1575259568924139625"
};

const CARGOS_BOTOES = [
  { label: "Visitante", cargoId: CARGOS.visitante, style: ButtonStyle.Secondary },
  { label: "Elfo de Mirkwood", cargoId: CARGOS.elfoMirkwood, style: ButtonStyle.Success }
];

const LEIS_PADRAO = [
  {
    numero: "PREÂMBULO",
    titulo: "Sob o reinado de Thranduil, Rei dos Elfos da Floresta",
    texto: "Mirkwood é um reino de tradição, honra e lealdade. Todos aqueles que habitam suas terras devem respeitar a Coroa, preservar a ordem e contribuir para a harmonia do reino."
  },
  {
    numero: "I",
    titulo: "DA COROA",
    texto: "1. A autoridade máxima do reino pertence ao Rei e à Rainha de Mirkwood.\n2. Os decretos reais devem ser respeitados por todos os habitantes.\n3. Nenhum membro poderá se declarar superior à autoridade da Coroa.\n4. Ofensas públicas à família real serão consideradas violações da ordem do reino."
  },
  {
    numero: "II",
    titulo: "DOS HABITANTES",
    texto: "1. Todos devem tratar os demais habitantes com respeito e dignidade.\n2. É proibido praticar perseguição, discriminação ou ameaças.\n3. Provocações e conflitos pessoais não devem comprometer a convivência do reino.\n4. Todos devem respeitar as decisões administrativas legítimas."
  },
  {
    numero: "III",
    titulo: "DA NOBREZA",
    texto: "1. Lordes, Ladies e demais nobres devem honrar seus títulos.\n2. Nenhum título poderá ser reivindicado sem reconhecimento da Coroa.\n3. Os nobres devem preservar a dignidade de suas casas e domínios.\n4. Disputas entre casas devem ser encaminhadas ao Conselho ou à Coroa."
  },
  {
    numero: "IV",
    titulo: "DO CONSELHO REAL",
    texto: "1. O Conselho deverá aconselhar a Coroa com responsabilidade e imparcialidade.\n2. Seus membros devem preservar a confidencialidade das deliberações internas.\n3. Nenhum conselheiro poderá utilizar sua posição para obter privilégios indevidos."
  },
  {
    numero: "V",
    titulo: "DA GUARDA REAL",
    texto: "1. A Guarda Real é responsável pela proteção do reino e de sua Coroa.\n2. Seus integrantes devem respeitar a hierarquia militar.\n3. Ordens legítimas dos superiores devem ser cumpridas.\n4. O uso do título de integrante da Guarda sem autorização é proibido."
  },
  {
    numero: "VI",
    titulo: "DA CONDUTA NO SERVIDOR",
    texto: "1. É proibido utilizar canais de maneira inadequada ou fora de sua finalidade.\n2. Spam, divulgação não autorizada e perturbação dos espaços públicos não serão tolerados.\n3. É proibido compartilhar informações privadas de outros membros sem autorização.\n4. Todos devem respeitar as orientações da equipe administrativa."
  },
  {
    numero: "VII",
    titulo: "DAS PUNIÇÕES",
    texto: "1. O descumprimento das leis poderá resultar em advertência, restrição de acesso, remoção de cargos ou expulsão.\n2. A gravidade da infração determinará a medida administrativa.\n3. Todos terão direito de apresentar sua defesa à administração.\n\nQue a Coroa permaneça firme, que a floresta permaneça protegida e que Mirkwood prospere sob sua própria honra.\n\nPela Coroa. Pela Floresta. Por Mirkwood."
  }
];

const DADOS_FILE = "./dados_mirkwood.json";

function lerDados() {
  if (!fs.existsSync(DADOS_FILE)) {
    return {
      cfg: {},
      leis: LEIS_PADRAO,
      perfis: {},
      candidaturas: {},
      recrutamentos: {}
    };
  }
  const raw = fs.readFileSync(DADOS_FILE, "utf8").trim();
  if (!raw) {
    return {
      cfg: {},
      leis: LEIS_PADRAO,
      perfis: {},
      candidaturas: {},
      recrutamentos: {}
    };
  }
  const parsed = JSON.parse(raw);
  return {
    cfg: parsed.cfg || {},
    leis: Array.isArray(parsed.leis) && parsed.leis.length > 0 ? parsed.leis : LEIS_PADRAO,
    perfis: parsed.perfis || {},
    candidaturas: parsed.candidaturas || {},
    recrutamentos: parsed.recrutamentos || {}
  };
}

function salvarDados(dados) {
  fs.writeFileSync(DADOS_FILE, JSON.stringify(dados, null, 2));
}

function getCfg(guildId) {
  const todos = lerDados();
  const s = todos.cfg[guildId] || {};
  return {
    boas_vindas: s.boas_vindas || CANAIS.boasVindas,
    leis_do_reino: s.leis_do_reino || CANAIS.leisDoReino,
    registro_personagem: s.registro_personagem || CANAIS.registroDePersonagem,
    decretos_reais: s.decretos_reais || CANAIS.decretosReais,
    abrir_atendimento: s.abrir_atendimento || CANAIS.abrirAtendimento,
    categoria_tickets: s.categoria_tickets || CATEGORIAS.atendimentoCoroa,
    recrutamento: s.recrutamento || CANAIS.recrutamento,
    logs: s.logs || CANAIS.registrosDoReino,
    cargo_visitante: s.cargo_visitante || CARGOS.visitante
  };
}

function salvarCfgGuild(guildId, novos) {
  const todos = lerDados();
  todos.cfg[guildId] = { ...(todos.cfg[guildId] || {}), ...novos };
  salvarDados(todos);
}

function eph(opts = {}) {
  return { ...opts, flags: (opts.flags || 0) | MessageFlags.Ephemeral };
}

function ehAdmin(interaction) {
  const member = interaction.member;
  if (!member) return false;
  if (member.permissions?.has(PermissionFlagsBits.Administrator)) return true;
  const lideranca = [
    CARGOS.reiMirkwood,
    CARGOS.rainhaMirkwood,
    CARGOS.principeHerdeiro,
    CARGOS.conselheiroMor,
    CARGOS.conselheiroReal,
    CARGOS.membroConselho,
    CARGOS.chancelerReal,
    CARGOS.capitaoGuarda,
    CARGOS.comandanteGuarda
  ];
  return lideranca.some(id => member.roles?.cache?.has(id));
}

function soAdmPermissao(interaction) {
  return Boolean(interaction.memberPermissions?.has(PermissionFlagsBits.Administrator) || interaction.member?.permissions?.has(PermissionFlagsBits.Administrator));
}

function botPodeGerenciarCargo(guild, role) {
  const botMember = guild.members.me;
  if (!botMember || !role) return false;
  if (!botMember.permissions.has(PermissionFlagsBits.ManageRoles)) return false;
  return botMember.roles.highest.position > role.position;
}

async function limparMensagensAntigasDoBot(canal, botId, limite = 25) {
  if (!canal || !canal.isTextBased()) return;
  const msgs = await canal.messages.fetch({ limit: limite }).catch(() => null);
  if (!msgs) return;
  const doBot = msgs.filter(m => m.author?.id === botId);
  for (const [, msg] of doBot) {
    await msg.delete().catch(() => {});
  }
}

function separador(grande = false) {
  return new SeparatorBuilder()
    .setDivider(true)
    .setSpacing(grande ? SeparatorSpacingSize.Large : SeparatorSpacingSize.Small);
}

function galeriaImagem(url) {
  return new MediaGalleryBuilder().addItems(
    new MediaGalleryItemBuilder().setURL(url)
  );
}

function cabecalhoComThumb(tituloGrande, subtitulo) {
  return new SectionBuilder()
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(`${tituloGrande}\n${subtitulo}`)
    )
    .setThumbnailAccessory(
      new ThumbnailBuilder().setURL(THUMB_URL)
    );
}

function criarContainerBase({
  tituloGrande,
  subtitulo,
  blocosTexto = [],
  sectionsBotoes = [],
  imagemAnexoUrl = null,
  incluirBannerEmbaixo = true,
  registroId = false
}) {
  const container = new ContainerBuilder().setAccentColor(COR_MIRKWOOD);

  container.addSectionComponents(cabecalhoComThumb(tituloGrande, subtitulo));
  container.addSeparatorComponents(separador(true));

  for (const bloco of blocosTexto) {
    container.addTextDisplayComponents(new TextDisplayBuilder().setContent(bloco));
  }

  for (const sec of sectionsBotoes) {
    container.addSeparatorComponents(separador(false));
    container.addSectionComponents(sec);
  }

  if (imagemAnexoUrl) {
    container.addSeparatorComponents(separador(false));
    container.addMediaGalleryComponents(galeriaImagem(imagemAnexoUrl));
  }

  if (incluirBannerEmbaixo) {
    container.addSeparatorComponents(separador(true));
    container.addMediaGalleryComponents(galeriaImagem(BANNER_URL));
  }

  container.addSeparatorComponents(separador(false));
  const rodape = registroId
    ? `-# 🌿 Mestre de Mirkwood • Floresta de Thranduil  |  Registro: ${crypto.randomUUID()}`
    : `-# 🌿 Mestre de Mirkwood • Reino da Floresta de Thranduil`;
  container.addTextDisplayComponents(new TextDisplayBuilder().setContent(rodape));

  return container;
}

async function registrarLog(guild, cfg, titulo, subtitulo, linhas) {
  if (!guild || !cfg.logs) return;
  const canalLog = guild.channels.cache.get(cfg.logs);
  if (!canalLog || !canalLog.isTextBased()) return;

  const container = criarContainerBase({
    tituloGrande: `# 🌿 ${titulo}`,
    subtitulo: `\`${subtitulo}\``,
    blocosTexto: [linhas.join("\n")],
    incluirBannerEmbaixo: false,
    registroId: true
  });

  await canalLog.send({
    components: [container],
    flags: MessageFlags.IsComponentsV2
  }).catch(() => {});
}

async function publicarLeis(guild, cfg, leis) {
  const canal = guild.channels.cache.get(cfg.leis_do_reino);
  if (!canal || !canal.isTextBased()) return;

  await limparMensagensAntigasDoBot(canal, client.user.id);

  const blocos = leis.map(l => {
    if (l.numero === "PREÂMBULO") {
      return `### ◆ Preâmbulo — ${l.titulo}\n${l.texto}`;
    }
    return `### ◆ Capítulo ${l.numero} — ${l.titulo}\n${l.texto}`;
  });

  const container = criarContainerBase({
    tituloGrande: `# 📜 ʟᴇɪꜱ ᴅᴏ ʀᴇɪɴᴏ ᴅᴇ ᴍɪʀᴋᴡᴏᴏᴅ`,
    subtitulo: "`Sob o reinado de Thranduil, Rei dos Elfos da Floresta`",
    blocosTexto: blocos,
    incluirBannerEmbaixo: true,
    registroId: false
  });

  await canal.send({
    components: [container],
    flags: MessageFlags.IsComponentsV2
  });
}

function montarBoasVindas(member, cfg) {
  return criarContainerBase({
    tituloGrande: `# 🌿 ʙᴇᴍ-ᴠɪɴᴅᴏ ᴀ ᴍɪʀᴋᴡᴏᴏᴅ`,
    subtitulo: `\`Reino da Floresta de Thranduil • ${member.user.tag}\``,
    blocosTexto: [
      `Saudações, ${member}! Você entrou nos domínios de **Mirkwood** e recebeu o cargo de **Visitante**.\n\n` +
      `\`\`\`\n1. Confira as leis em #leis-do-reino\n2. Registre seu personagem em #registro-de-personagem\n3. Abra ticket em #abrir-atendimento se precisar de ajuda\n\`\`\`` +
      `\n\`• Leis:\` <#${cfg.leis_do_reino}> • \`• Registro:\` <#${cfg.registro_personagem}> • \`• Atendimento:\` <#${cfg.abrir_atendimento}>`
    ],
    incluirBannerEmbaixo: true,
    registroId: true
  });
}

function montarContainerPerfil(user, perfil) {
  return criarContainerBase({
    tituloGrande: `# 🧝 ᴘᴇʀꜰɪʟ • ${perfil.nome.toUpperCase()}`,
    subtitulo: `\`Membro: ${user.tag}\``,
    blocosTexto: [
      `\`Jogador:\` ${user}\n` +
      `\`Nome:\` **${perfil.nome}**\n` +
      `\`Linhagem:\` **${perfil.linhagem}**\n` +
      `\`Idade:\` ${perfil.idade || "Não informada"}\n` +
      `\`Função / Cargo:\` ${perfil.cargoDesejado || "A definir"}\n\n` +
      `### ◆ História\n${perfil.historia}`
    ],
    incluirBannerEmbaixo: true,
    registroId: true
  });
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ],
  partials: [Partials.Channel]
});

const embedTemp = new Map();

const comandos = [
  new SlashCommandBuilder()
    .setName("config")
    .setDescription("Configura canais e cargo inicial do reino")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addChannelOption(o => o.setName("boas_vindas").setDescription("Canal boas-vindas"))
    .addChannelOption(o => o.setName("leis_do_reino").setDescription("Canal leis-do-reino"))
    .addChannelOption(o => o.setName("registro_personagem").setDescription("Canal registro-de-personagem"))
    .addChannelOption(o => o.setName("decretos_reais").setDescription("Canal decretos-reais"))
    .addChannelOption(o => o.setName("abrir_atendimento").setDescription("Canal abrir-atendimento"))
    .addChannelOption(o => o.setName("categoria_tickets").setDescription("Categoria ou canal dos tickets").addChannelTypes(ChannelType.GuildCategory, ChannelType.GuildText))
    .addChannelOption(o => o.setName("recrutamento").setDescription("Canal recrutamento"))
    .addChannelOption(o => o.setName("logs").setDescription("Canal registros-do-reino"))
    .addRoleOption(o => o.setName("cargo_visitante").setDescription("Cargo inicial Visitante")),

  new SlashCommandBuilder()
    .setName("setup_mirkwood")
    .setDescription("Publica as leis e envia painéis de registro, cargos, recrutamento e tickets")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  new SlashCommandBuilder()
    .setName("lei_publicar")
    .setDescription("Adiciona uma lei e atualiza a publicação em #leis-do-reino")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addStringOption(o => o.setName("numero").setDescription("Capítulo ou código (Ex: VIII)").setRequired(true))
    .addStringOption(o => o.setName("titulo").setDescription("Título da lei").setRequired(true))
    .addStringOption(o => o.setName("texto").setDescription("Texto da lei").setRequired(true)),

  new SlashCommandBuilder()
    .setName("embed")
    .setDescription("Abre o painel grande na tela pra criar mensagem estilizada de Mirkwood")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addRoleOption(o => o.setName("mencionar_cargo").setDescription("Cargo mencionado acima da mensagem"))
    .addBooleanOption(o => o.setName("banner").setDescription("Banner grande embaixo? (Padrão: Sim)"))
    .addChannelOption(o => o.setName("canal").setDescription("Canal onde enviar"))
    .addAttachmentOption(o => o.setName("imagem").setDescription("Imagem anexada na mensagem (opcional)")),

  new SlashCommandBuilder()
    .setName("anuncio_coroa")
    .setDescription("Publica um comunicado oficial da Coroa")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
    .addStringOption(o => o.setName("titulo").setDescription("Título do anúncio").setRequired(true))
    .addStringOption(o => o.setName("mensagem").setDescription("Texto oficial").setRequired(true))
    .addChannelOption(o => o.setName("canal").setDescription("Canal de destino (padrão: decretos-reais)"))
    .addRoleOption(o => o.setName("mencionar").setDescription("Cargo para mencionar (opcional)")),

  new SlashCommandBuilder()
    .setName("perfil")
    .setDescription("Consulta o perfil de um personagem registrado")
    .addUserOption(o => o.setName("membro").setDescription("Membro para consultar (opcional)"))
].map(c => c.toJSON());

client.once("clientReady", async () => {
  console.log(`Mestre de Mirkwood online como ${client.user.tag}`);
  client.user.setActivity("Floresta de Thranduil", { type: ActivityType.Watching });

  const rest = new REST({ version: "10" }).setToken(TOKEN);
  try {
    await rest.put(Routes.applicationCommands(client.user.id), { body: comandos });
    console.log("Comandos registrados.");
  } catch (err) {
    console.error("Erro ao registrar comandos:", err);
  }
});

client.on("guildMemberAdd", async (member) => {
  const cfg = getCfg(member.guild.id);
  if (cfg.cargo_visitante) {
    const role = member.guild.roles.cache.get(cfg.cargo_visitante);
    if (role && botPodeGerenciarCargo(member.guild, role)) {
      await member.roles.add(role).catch(() => {});
    }
  }

  if (cfg.boas_vindas) {
    const canal = member.guild.channels.cache.get(cfg.boas_vindas);
    if (canal && canal.isTextBased()) {
      await canal.send({
        components: [montarBoasVindas(member, cfg)],
        flags: MessageFlags.IsComponentsV2
      }).catch(() => {});
    }
  }
});

client.on("interactionCreate", async (interaction) => {
  try {
    if (!interaction.guildId) return;
    const cfg = getCfg(interaction.guildId);
    const dados = lerDados();

    if (interaction.isChatInputCommand()) {
      const { commandName } = interaction;

      if (commandName === "config") {
        if (!ehAdmin(interaction)) {
          return interaction.reply(eph({ content: "Só a liderança e administração podem usar esse comando." }));
        }

        const novos = {};
        const canais = ["boas_vindas", "leis_do_reino", "registro_personagem", "decretos_reais", "abrir_atendimento", "categoria_tickets", "recrutamento", "logs"];
        for (const c of canais) {
          const ch = interaction.options.getChannel(c);
          if (ch) novos[c] = ch.id;
        }
        const visitante = interaction.options.getRole("cargo_visitante");
        if (visitante) novos.cargo_visitante = visitante.id;

        salvarCfgGuild(interaction.guildId, novos);
        await registrarLog(interaction.guild, cfg, "CONFIGURAÇÃO ATUALIZADA", "Administração", [
          `\`Responsável:\` ${interaction.user}`,
          `\`Canais/Cargos alterados:\` ${Object.keys(novos).join(", ") || "Nenhum"}`
        ]);
        return interaction.reply(eph({ content: "Configurações salvas." }));
      }

      if (commandName === "setup_mirkwood") {
        if (!ehAdmin(interaction)) {
          return interaction.reply(eph({ content: "Só a liderança e administração podem usar esse comando." }));
        }

        await interaction.deferReply(eph());

        salvarDados(dados);
        await publicarLeis(interaction.guild, cfg, dados.leis);

        const canalRegistro = interaction.guild.channels.cache.get(cfg.registro_personagem);
        if (canalRegistro && canalRegistro.isTextBased()) {
          await limparMensagensAntigasDoBot(canalRegistro, client.user.id);

          const secRegistro = new SectionBuilder()
            .addTextDisplayComponents(
              new TextDisplayBuilder().setContent(
                `### ◆ Registrar Personagem\n` +
                `\`Preencha nome, linhagem, idade, função e história para aprovação da administração.\``
              )
            )
            .setButtonAccessory(
              new ButtonBuilder()
                .setCustomId("mirkwood_abrir_registro")
                .setLabel("Registrar Personagem")
                .setEmoji("🧝")
                .setStyle(ButtonStyle.Success)
            );

          const secCandidatura = new SectionBuilder()
            .addTextDisplayComponents(
              new TextDisplayBuilder().setContent(
                `### ◆ Recrutamento da Guarda Real\n` +
                `\`Envie sua inscrição para avaliação e aprovação da Guarda Real e administração.\``
              )
            )
            .setButtonAccessory(
              new ButtonBuilder()
                .setCustomId("mirkwood_abrir_recrutamento")
                .setLabel("Candidatar-se à Guarda")
                .setEmoji("🏹")
                .setStyle(ButtonStyle.Primary)
            );

          const botoesCargos = CARGOS_BOTOES.map(b =>
            new ButtonBuilder()
              .setCustomId(`mirkwood_cargo_${b.cargoId}`)
              .setLabel(b.label)
              .setStyle(b.style)
          );

          const containerRegistro = criarContainerBase({
            tituloGrande: `# 🌿 ᴘᴏʀᴛãᴏ ᴅᴇ ᴍɪʀᴋᴡᴏᴏᴅ`,
            subtitulo: "`Registro de personagens, recrutamento e cargos`",
            blocosTexto: [
              `Use os botões abaixo para registrar seu personagem, candidatar-se à Guarda Real ou pegar cargos selecionáveis.\n` +
              `\`\`\`\nCargos selecionáveis:\n• Visitante • Elfo de Mirkwood\n\`\`\``
            ],
            sectionsBotoes: [secRegistro, secCandidatura],
            incluirBannerEmbaixo: true
          });
          containerRegistro.addSeparatorComponents(separador(false));
          containerRegistro.addActionRowComponents(new ActionRowBuilder().addComponents(botoesCargos));

          await canalRegistro.send({
            components: [containerRegistro],
            flags: MessageFlags.IsComponentsV2
          });
        }

        const canalAtendimento = interaction.guild.channels.cache.get(cfg.abrir_atendimento);
        if (canalAtendimento && canalAtendimento.isTextBased()) {
          await limparMensagensAntigasDoBot(canalAtendimento, client.user.id);

          const menuTicket = new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
              .setCustomId("mirkwood_menu_ticket")
              .setPlaceholder("Escolha o tipo de atendimento...")
              .addOptions([
                { label: "Suporte", value: "suporte", description: "Ajuda geral no servidor e RP", emoji: "🌿" },
                { label: "Assuntos administrativos", value: "administrativo", description: "Registros, cargos, leis e denúncias", emoji: "📜" },
                { label: "Recrutamento", value: "recrutamento", description: "Ingresso na Guarda ou funções do reino", emoji: "🏹" },
                { label: "Contato com a administração", value: "admin", description: "Falar diretamente com a administração", emoji: "👑" }
              ])
          );

          const containerTicket = criarContainerBase({
            tituloGrande: `# 🌲 ᴀᴛᴇɴᴅɪᴍᴇɴᴛᴏ • ᴍɪʀᴋᴡᴏᴏᴅ`,
            subtitulo: "`Canais privados com a administração`",
            blocosTexto: [
              `\`🌿 Suporte\` — \`Ajuda e orientações gerais\`\n` +
              `\`📜 Assuntos administrativos\` — \`Registros, cargos e normas\`\n` +
              `\`🏹 Recrutamento\` — \`Candidaturas e vagas do reino\`\n` +
              `\`👑 Contato com a administração\` — \`Tratativas diretas com a gestão\``
            ],
            incluirBannerEmbaixo: true
          });
          containerTicket.addSeparatorComponents(separador(false));
          containerTicket.addActionRowComponents(menuTicket);

          await canalAtendimento.send({
            components: [containerTicket],
            flags: MessageFlags.IsComponentsV2
          });
        }

        return interaction.editReply("Leis publicadas e painéis de Mirkwood enviados.");
      }

      if (commandName === "lei_publicar") {
        if (!ehAdmin(interaction)) {
          return interaction.reply(eph({ content: "Só a administração pode publicar leis." }));
        }

        await interaction.deferReply(eph());
        const numero = interaction.options.getString("numero");
        const titulo = interaction.options.getString("titulo");
        const texto = interaction.options.getString("texto");

        dados.leis.push({ numero, titulo, texto });
        salvarDados(dados);

        await publicarLeis(interaction.guild, cfg, dados.leis);
        await registrarLog(interaction.guild, cfg, "LEI PUBLICADA", "Legislação de Mirkwood", [
          `\`Autor:\` ${interaction.user}`,
          `\`Lei:\` **${numero} — ${titulo}**`
        ]);

        return interaction.editReply(`Lei **${numero} — ${titulo}** publicada em <#${cfg.leis_do_reino}>.`);
      }

      if (commandName === "embed") {
        if (!soAdmPermissao(interaction)) {
          return interaction.reply(eph({ content: "Só quem tem permissão de administrador pode usar esse comando." }));
        }

        const cargo = interaction.options.getRole("mencionar_cargo");
        const banner = interaction.options.getBoolean("banner") ?? true;
        const canal = interaction.options.getChannel("canal") || interaction.channel;
        const anexo = interaction.options.getAttachment("imagem");

        embedTemp.set(interaction.user.id, {
          cargoId: cargo ? cargo.id : null,
          banner,
          canalId: canal.id,
          imagemUrl: anexo ? anexo.url : null
        });

        const modal = new ModalBuilder()
          .setCustomId("modal_mirkwood_embed")
          .setTitle("Criar Mensagem • Mirkwood");

        const tituloInput = new TextInputBuilder()
          .setCustomId("m_titulo")
          .setLabel("Título")
          .setPlaceholder("Ex: DECRETO REAL DE MIRKWOOD")
          .setStyle(TextInputStyle.Short)
          .setRequired(true);

        const subtituloInput = new TextInputBuilder()
          .setCustomId("m_subtitulo")
          .setLabel("Subtítulo curto (opcional)")
          .setPlaceholder("Ex: Conselho da Floresta de Thranduil")
          .setStyle(TextInputStyle.Short)
          .setRequired(false);

        const textoInput = new TextInputBuilder()
          .setCustomId("m_texto")
          .setLabel("Texto da Mensagem")
          .setPlaceholder("Escreva todo o texto aqui. Você pode pular linhas livremente.")
          .setStyle(TextInputStyle.Paragraph)
          .setRequired(true);

        const responsavelInput = new TextInputBuilder()
          .setCustomId("m_responsavel")
          .setLabel("Responsável (opcional)")
          .setPlaceholder("Ex: Rei Thranduil")
          .setStyle(TextInputStyle.Short)
          .setRequired(false);

        modal.addComponents(
          new ActionRowBuilder().addComponents(tituloInput),
          new ActionRowBuilder().addComponents(subtituloInput),
          new ActionRowBuilder().addComponents(textoInput),
          new ActionRowBuilder().addComponents(responsavelInput)
        );

        return interaction.showModal(modal);
      }

      if (commandName === "anuncio_coroa") {
        if (!ehAdmin(interaction)) {
          return interaction.reply(eph({ content: "Só a administração pode publicar anúncios da Coroa." }));
        }

        const titulo = interaction.options.getString("titulo");
        const mensagem = interaction.options.getString("mensagem");
        const canalOp = interaction.options.getChannel("canal");
        const cargoOp = interaction.options.getRole("mencionar");
        const destino = canalOp || interaction.guild.channels.cache.get(cfg.decretos_reais) || interaction.channel;

        const blocos = [];
        if (cargoOp) blocos.push(`${cargoOp}`);
        blocos.push(mensagem);
        blocos.push(`### ◆ Emitido por\n\`${interaction.user.tag}\``);

        const container = criarContainerBase({
          tituloGrande: `# 👑 ᴀɴúɴᴄɪᴏ ᴅᴀ ᴄᴏʀᴏᴀ • ${titulo.toUpperCase()}`,
          subtitulo: "`Comunicado oficial de Mirkwood`",
          blocosTexto: blocos,
          incluirBannerEmbaixo: true,
          registroId: true
        });

        await destino.send({
          components: [container],
          flags: MessageFlags.IsComponentsV2
        });

        await registrarLog(interaction.guild, cfg, "ANÚNCIO DA COROA", "Comunicado Oficial", [
          `\`Autor:\` ${interaction.user}`,
          `\`Canal:\` ${destino}`,
          `\`Título:\` **${titulo}**`
        ]);

        return interaction.reply(eph({ content: `Anúncio enviado em ${destino}.` }));
      }

      if (commandName === "perfil") {
        const alvo = interaction.options.getUser("membro") || interaction.user;
        const perfil = dados.perfis[alvo.id];
        if (!perfil) {
          return interaction.reply(eph({ content: `${alvo} ainda não possui um personagem registrado.` }));
        }

        return interaction.reply({
          components: [montarContainerPerfil(alvo, perfil)],
          flags: MessageFlags.IsComponentsV2
        });
      }
    }

    if (interaction.isButton()) {
      if (interaction.customId === "mirkwood_abrir_registro") {
        const modal = new ModalBuilder()
          .setCustomId("modal_mirkwood_registro")
          .setTitle("Registro de Personagem • Mirkwood");

        const nomeInput = new TextInputBuilder()
          .setCustomId("reg_nome")
          .setLabel("Nome do personagem")
          .setStyle(TextInputStyle.Short)
          .setRequired(true);

        const linhagemInput = new TextInputBuilder()
          .setCustomId("reg_linhagem")
          .setLabel("Linhagem (Ex: Elfo da Floresta, Nobre, etc)")
          .setStyle(TextInputStyle.Short)
          .setRequired(true);

        const idadeCargoInput = new TextInputBuilder()
          .setCustomId("reg_idade_cargo")
          .setLabel("Idade e cargo desejado")
          .setPlaceholder("Ex: 420 anos | Elfo de Mirkwood")
          .setStyle(TextInputStyle.Short)
          .setRequired(true);

        const historiaInput = new TextInputBuilder()
          .setCustomId("reg_historia")
          .setLabel("História do personagem")
          .setStyle(TextInputStyle.Paragraph)
          .setRequired(true);

        modal.addComponents(
          new ActionRowBuilder().addComponents(nomeInput),
          new ActionRowBuilder().addComponents(linhagemInput),
          new ActionRowBuilder().addComponents(idadeCargoInput),
          new ActionRowBuilder().addComponents(historiaInput)
        );

        return interaction.showModal(modal);
      }

      if (interaction.customId === "mirkwood_abrir_recrutamento") {
        const modal = new ModalBuilder()
          .setCustomId("modal_mirkwood_recrutamento")
          .setTitle("Recrutamento da Guarda Real • Mirkwood");

        const cargoDesejado = new TextInputBuilder()
          .setCustomId("rec_cargo")
          .setLabel("Posto ou função na Guarda Real")
          .setPlaceholder("Ex: Recruta da Guarda, Guarda Real")
          .setStyle(TextInputStyle.Short)
          .setRequired(true);

        const experiencia = new TextInputBuilder()
          .setCustomId("rec_exp")
          .setLabel("Experiência e disponibilidade")
          .setStyle(TextInputStyle.Paragraph)
          .setRequired(true);

        const motivo = new TextInputBuilder()
          .setCustomId("rec_motivo")
          .setLabel("Por que deseja servir na Guarda Real?")
          .setStyle(TextInputStyle.Paragraph)
          .setRequired(true);

        modal.addComponents(
          new ActionRowBuilder().addComponents(cargoDesejado),
          new ActionRowBuilder().addComponents(experiencia),
          new ActionRowBuilder().addComponents(motivo)
        );

        return interaction.showModal(modal);
      }

      if (interaction.customId.startsWith("mirkwood_cargo_")) {
        await interaction.deferReply(eph());
        const cargoId = interaction.customId.replace("mirkwood_cargo_", "");
        const role = interaction.guild.roles.cache.get(cargoId) || await interaction.guild.roles.fetch(cargoId).catch(() => null);
        if (!role) {
          return interaction.editReply("Cargo não encontrado no servidor.");
        }

        if (!botPodeGerenciarCargo(interaction.guild, role)) {
          return interaction.editReply(
            `Não consegui alterar o cargo **${role.name}**. Confere se o bot tem permissão de **Gerenciar Cargos** e se o cargo do bot está **acima** de **${role.name}** na lista de cargos.`
          );
        }

        const membro = interaction.member;
        const jaTem = membro.roles.cache.has(role.id);

        if (jaTem) {
          await membro.roles.remove(role);
          await registrarLog(interaction.guild, cfg, "CARGO REMOVIDO", "Painel de Cargos", [
            `\`Membro:\` ${membro}`,
            `\`Cargo:\` ${role}`
          ]);
          return interaction.editReply(`Cargo **${role.name}** removido.`);
        } else {
          await membro.roles.add(role);
          await registrarLog(interaction.guild, cfg, "CARGO ATRIBUÍDO", "Painel de Cargos", [
            `\`Membro:\` ${membro}`,
            `\`Cargo:\` ${role}`
          ]);
          return interaction.editReply(`Cargo **${role.name}** atribuído.`);
        }
      }

      if (interaction.customId.startsWith("aprovar_reg_")) {
        if (!ehAdmin(interaction)) {
          return interaction.reply(eph({ content: "Só a administração pode aprovar registros." }));
        }

        await interaction.deferReply(eph());
        const chave = interaction.customId.replace("aprovar_reg_", "");
        const pend = dados.candidaturas[chave];
        if (!pend) return interaction.editReply("Registro não encontrado ou já processado.");

        dados.perfis[pend.userId] = {
          nome: pend.nome,
          linhagem: pend.linhagem,
          idade: pend.idade,
          cargoDesejado: pend.cargoDesejado,
          historia: pend.historia
        };
        delete dados.candidaturas[chave];
        salvarDados(dados);

        const membro = await interaction.guild.members.fetch(pend.userId).catch(() => null);
        if (membro && cfg.cargo_visitante && membro.roles.cache.has(cfg.cargo_visitante)) {
          const roleVis = interaction.guild.roles.cache.get(cfg.cargo_visitante);
          if (roleVis && botPodeGerenciarCargo(interaction.guild, roleVis)) {
            await membro.roles.remove(roleVis).catch(() => {});
          }
        }
        if (membro && pend.cargoId) {
          const role = interaction.guild.roles.cache.get(pend.cargoId);
          if (role && botPodeGerenciarCargo(interaction.guild, role)) {
            await membro.roles.add(role).catch(() => {});
          }
        }

        await interaction.message.delete().catch(() => {});
        await registrarLog(interaction.guild, cfg, "REGISTRO APROVADO", "Cadastro de Personagem", [
          `\`Aprovado por:\` ${interaction.user}`,
          `\`Jogador:\` <@${pend.userId}>`,
          `\`Personagem:\` **${pend.nome}** (${pend.linhagem})`
        ]);

        return interaction.editReply(`Registro de <@${pend.userId}> aprovado.`);
      }

      if (interaction.customId.startsWith("rejeitar_reg_")) {
        if (!ehAdmin(interaction)) {
          return interaction.reply(eph({ content: "Só a administração pode rejeitar registros." }));
        }

        await interaction.deferReply(eph());
        const chave = interaction.customId.replace("rejeitar_reg_", "");
        const pend = dados.candidaturas[chave];
        if (pend) {
          delete dados.candidaturas[chave];
          salvarDados(dados);
        }

        await interaction.message.delete().catch(() => {});
        await registrarLog(interaction.guild, cfg, "REGISTRO REJEITADO", "Cadastro de Personagem", [
          `\`Rejeitado por:\` ${interaction.user}`,
          `\`Jogador:\` ${pend ? `<@${pend.userId}>` : chave}`,
          `\`Personagem:\` ${pend ? `**${pend.nome}**` : "N/A"}`
        ]);

        return interaction.editReply("Registro rejeitado.");
      }

      if (interaction.customId.startsWith("aprovar_rec_")) {
        if (!ehAdmin(interaction)) {
          return interaction.reply(eph({ content: "Só a administração ou comando da Guarda pode aprovar recrutamentos." }));
        }

        await interaction.deferReply(eph());
        const chave = interaction.customId.replace("aprovar_rec_", "");
        const rec = dados.recrutamentos[chave];
        if (!rec) return interaction.editReply("Candidatura não encontrada ou já processada.");

        delete dados.recrutamentos[chave];
        salvarDados(dados);

        const membro = await interaction.guild.members.fetch(rec.userId).catch(() => null);
        const cargoRecruta = interaction.guild.roles.cache.get(CARGOS.recrutaGuarda);
        const cargoGuarda = interaction.guild.roles.cache.get(CARGOS.guarda);

        if (membro) {
          if (cargoRecruta && botPodeGerenciarCargo(interaction.guild, cargoRecruta)) {
            await membro.roles.add(cargoRecruta).catch(() => {});
          }
          if (cargoGuarda && botPodeGerenciarCargo(interaction.guild, cargoGuarda)) {
            await membro.roles.add(cargoGuarda).catch(() => {});
          }
        }

        await interaction.message.delete().catch(() => {});
        await registrarLog(interaction.guild, cfg, "RECRUTAMENTO APROVADO", "Guarda Real", [
          `\`Aprovado por:\` ${interaction.user}`,
          `\`Candidato:\` <@${rec.userId}>`,
          `\`Função:\` **${rec.cargoPretendido}**`
        ]);

        return interaction.editReply(`Candidatura de <@${rec.userId}> aprovada.`);
      }

      if (interaction.customId.startsWith("rejeitar_rec_")) {
        if (!ehAdmin(interaction)) {
          return interaction.reply(eph({ content: "Só a administração ou comando da Guarda pode rejeitar recrutamentos." }));
        }

        await interaction.deferReply(eph());
        const chave = interaction.customId.replace("rejeitar_rec_", "");
        const rec = dados.recrutamentos[chave];
        if (rec) {
          delete dados.recrutamentos[chave];
          salvarDados(dados);
        }

        await interaction.message.delete().catch(() => {});
        await registrarLog(interaction.guild, cfg, "RECRUTAMENTO REJEITADO", "Guarda Real", [
          `\`Rejeitado por:\` ${interaction.user}`,
          `\`Candidato:\` ${rec ? `<@${rec.userId}>` : chave}`,
          `\`Função:\` ${rec ? `**${rec.cargoPretendido}**` : "N/A"}`
        ]);

        return interaction.editReply("Candidatura rejeitada.");
      }

      if (interaction.customId === "mirkwood_fechar_ticket") {
        if (!ehAdmin(interaction) && !interaction.channel?.topic?.includes(`dono:${interaction.user.id}`)) {
          return interaction.reply(eph({ content: "Você não tem permissão para fechar este ticket." }));
        }

        await interaction.reply("Encerrando atendimento em 5 segundos...");
        await registrarLog(interaction.guild, cfg, "TICKET ENCERRADO", "Atendimento", [
          `\`Canal:\` #${interaction.channel.name}`,
          `\`Encerrado por:\` ${interaction.user}`
        ]);

        setTimeout(() => interaction.channel.delete().catch(() => {}), 5000);
      }
    }

    if (interaction.isStringSelectMenu() && interaction.customId === "mirkwood_menu_ticket") {
      await interaction.deferReply(eph());

      const tipo = interaction.values[0];
      const nomes = {
        suporte: "🌿・suporte",
        administrativo: "📜・administrativo",
        recrutamento: "🏹・recrutamento",
        admin: "👑・admin"
      };
      const rotulos = {
        suporte: "Suporte",
        administrativo: "Assuntos administrativos",
        recrutamento: "Recrutamento",
        admin: "Contato com a administração"
      };

      const existente = interaction.guild.channels.cache.find(
        c => c.topic === `ticket_dono:${interaction.user.id}`
      );
      if (existente) {
        return interaction.editReply(`Você já possui um ticket aberto em ${existente}.`);
      }

      const numero = String(Math.floor(Math.random() * 9000) + 1000);
      const parentId = interaction.guild.channels.cache.get(cfg.categoria_tickets)?.type === ChannelType.GuildCategory
        ? cfg.categoria_tickets
        : CATEGORIAS.atendimentoCoroa;

      const canalTicket = await interaction.guild.channels.create({
        name: `${nomes[tipo]}-${numero}`,
        type: ChannelType.GuildText,
        topic: `ticket_dono:${interaction.user.id}`,
        parent: parentId,
        permissionOverwrites: [
          { id: interaction.guild.id, deny: [PermissionFlagsBits.ViewChannel] },
          { id: interaction.user.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.AttachFiles] },
          { id: CARGOS.reiMirkwood, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] },
          { id: CARGOS.rainhaMirkwood, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] },
          { id: CARGOS.conselheiroMor, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] },
          { id: CARGOS.conselheiroReal, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] },
          { id: client.user.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ManageChannels] }
        ]
      });

      const secFechar = new SectionBuilder()
        .addTextDisplayComponents(
          new TextDisplayBuilder().setContent(
            `\`Categoria:\` **${rotulos[tipo]}**\n` +
            `\`Aberto por:\` ${interaction.user}\n` +
            `\`Administração:\` <@&${CARGOS.conselheiroMor}> <@&${CARGOS.conselheiroReal}>\n\n` +
            `Descreva sua solicitação e aguarde a equipe do reino.`
          )
        )
        .setButtonAccessory(
          new ButtonBuilder()
            .setCustomId("mirkwood_fechar_ticket")
            .setLabel("Fechar Ticket")
            .setEmoji("🔒")
            .setStyle(ButtonStyle.Danger)
        );

      const containerTicket = criarContainerBase({
        tituloGrande: `# 🌲 ᴀᴛᴇɴᴅɪᴍᴇɴᴛᴏ • ${rotulos[tipo].toUpperCase()}`,
        subtitulo: "`Sala privada de Mirkwood`",
        sectionsBotoes: [secFechar],
        incluirBannerEmbaixo: true,
        registroId: true
      });

      await canalTicket.send({
        components: [containerTicket],
        flags: MessageFlags.IsComponentsV2
      });

      await registrarLog(interaction.guild, cfg, "TICKET ABERTO", "Atendimento", [
        `\`Canal:\` ${canalTicket}`,
        `\`Membro:\` ${interaction.user}`,
        `\`Tipo:\` **${rotulos[tipo]}**`
      ]);

      return interaction.editReply(`Atendimento criado em ${canalTicket}.`);
    }

    if (interaction.isModalSubmit()) {
      if (interaction.customId === "modal_mirkwood_embed") {
        if (!soAdmPermissao(interaction)) {
          return interaction.reply(eph({ content: "Só quem tem permissão de administrador pode usar esse comando." }));
        }

        const dadosEmbed = embedTemp.get(interaction.user.id) || { cargoId: null, banner: true, canalId: interaction.channelId, imagemUrl: null };
        embedTemp.delete(interaction.user.id);

        const titulo = interaction.fields.getTextInputValue("m_titulo");
        const subtitulo = interaction.fields.getTextInputValue("m_subtitulo");
        const texto = interaction.fields.getTextInputValue("m_texto");
        const responsavel = interaction.fields.getTextInputValue("m_responsavel");

        const blocos = [];
        if (dadosEmbed.cargoId) blocos.push(`<@&${dadosEmbed.cargoId}>`);
        blocos.push(texto);
        if (responsavel && responsavel.trim().length > 0) {
          blocos.push(`### ◆ Responsável\n\`${responsavel.trim()}\``);
        }

        const container = criarContainerBase({
          tituloGrande: `# 🌿 ${titulo}`,
          subtitulo: subtitulo && subtitulo.trim().length > 0 ? `\`${subtitulo.trim()}\`` : "`Reino da Floresta de Thranduil • Mirkwood`",
          blocosTexto: blocos,
          imagemAnexoUrl: dadosEmbed.imagemUrl,
          incluirBannerEmbaixo: dadosEmbed.banner,
          registroId: true
        });

        const destino = interaction.guild.channels.cache.get(dadosEmbed.canalId) || interaction.channel;
        await destino.send({
          components: [container],
          flags: MessageFlags.IsComponentsV2
        });

        await registrarLog(interaction.guild, cfg, "EMBED PUBLICADO", "Comunicado Personalizado", [
          `\`Autor:\` ${interaction.user}`,
          `\`Canal:\` ${destino}`,
          `\`Título:\` **${titulo}**`
        ]);

        return interaction.reply(eph({ content: `Mensagem enviada em ${destino}.` }));
      }

      if (interaction.customId === "modal_mirkwood_registro") {
        const nome = interaction.fields.getTextInputValue("reg_nome");
        const linhagem = interaction.fields.getTextInputValue("reg_linhagem");
        const idadeCargo = interaction.fields.getTextInputValue("reg_idade_cargo");
        const historia = interaction.fields.getTextInputValue("reg_historia");

        const partes = idadeCargo.split("|").map(p => p.trim());
        const idade = partes[0] || idadeCargo;
        const cargoDesejado = partes[1] || "Elfo de Mirkwood";

        const mapaCargos = {
          "elfo de mirkwood": CARGOS.elfoMirkwood,
          "visitante": CARGOS.visitante
        };
        const cargoId = mapaCargos[cargoDesejado.toLowerCase()] || CARGOS.elfoMirkwood;

        const chave = `${interaction.user.id}_${Date.now()}`;
        dados.candidaturas[chave] = {
          userId: interaction.user.id,
          nome,
          linhagem,
          idade,
          cargoDesejado,
          cargoId,
          historia
        };
        salvarDados(dados);

        const canalAnalise = interaction.guild.channels.cache.get(CANAIS.salaoDaAdministracao) ||
          interaction.guild.channels.cache.get(cfg.registro_personagem);

        if (canalAnalise && canalAnalise.isTextBased()) {
          const secAprovacao = new SectionBuilder()
            .addTextDisplayComponents(
              new TextDisplayBuilder().setContent(
                `\`Jogador:\` ${interaction.user}\n` +
                `\`Nome:\` **${nome}**\n` +
                `\`Linhagem:\` **${linhagem}**\n` +
                `\`Idade:\` ${idade}\n` +
                `\`Cargo sugerido:\` ${cargoDesejado}\n\n` +
                `### ◆ História\n${historia}`
              )
            )
            .setButtonAccessory(
              new ButtonBuilder()
                .setCustomId(`aprovar_reg_${chave}`)
                .setLabel("Aprovar")
                .setStyle(ButtonStyle.Success)
            );

          const secRejeitar = new SectionBuilder()
            .addTextDisplayComponents(
              new TextDisplayBuilder().setContent("`Rejeitar e descartar este registro`")
            )
            .setButtonAccessory(
              new ButtonBuilder()
                .setCustomId(`rejeitar_reg_${chave}`)
                .setLabel("Rejeitar")
                .setStyle(ButtonStyle.Danger)
            );

          const containerAnalise = criarContainerBase({
            tituloGrande: `# 📜 ɴᴏᴠᴏ ʀᴇɢɪꜱᴛʀᴏ • ${nome.toUpperCase()}`,
            subtitulo: "`Aguardando aprovação da administração`",
            sectionsBotoes: [secAprovacao, secRejeitar],
            incluirBannerEmbaixo: false,
            registroId: true
          });

          await canalAnalise.send({
            components: [containerAnalise],
            flags: MessageFlags.IsComponentsV2
          });
        }

        await registrarLog(interaction.guild, cfg, "REGISTRO ENVIADO", "Cadastro de Personagem", [
          `\`Jogador:\` ${interaction.user}`,
          `\`Personagem:\` **${nome}** (${linhagem})`
        ]);

        return interaction.reply(eph({ content: "Seu personagem foi enviado para aprovação da administração." }));
      }

      if (interaction.customId === "modal_mirkwood_recrutamento") {
        const cargoPretendido = interaction.fields.getTextInputValue("rec_cargo");
        const exp = interaction.fields.getTextInputValue("rec_exp");
        const motivo = interaction.fields.getTextInputValue("rec_motivo");

        const chave = `${interaction.user.id}_${Date.now()}`;
        dados.recrutamentos[chave] = {
          userId: interaction.user.id,
          cargoPretendido,
          exp,
          motivo
        };
        salvarDados(dados);

        const canalRec = interaction.guild.channels.cache.get(cfg.recrutamento) ||
          interaction.guild.channels.cache.get(CANAIS.salaoDaAdministracao);

        if (canalRec && canalRec.isTextBased()) {
          const secAprovarRec = new SectionBuilder()
            .addTextDisplayComponents(
              new TextDisplayBuilder().setContent(
                `\`Candidato:\` ${interaction.user}\n` +
                `\`Função:\` **${cargoPretendido}**\n\n` +
                `### ◆ Experiência e Disponibilidade\n${exp}\n\n` +
                `### ◆ Motivação\n${motivo}`
              )
            )
            .setButtonAccessory(
              new ButtonBuilder()
                .setCustomId(`aprovar_rec_${chave}`)
                .setLabel("Aprovar na Guarda")
                .setStyle(ButtonStyle.Success)
            );

          const secRejeitarRec = new SectionBuilder()
            .addTextDisplayComponents(
              new TextDisplayBuilder().setContent("`Rejeitar candidatura`")
            )
            .setButtonAccessory(
              new ButtonBuilder()
                .setCustomId(`rejeitar_rec_${chave}`)
                .setLabel("Rejeitar")
                .setStyle(ButtonStyle.Danger)
            );

          const containerRec = criarContainerBase({
            tituloGrande: `# 🏹 ʀᴇᴄʀᴜᴛᴀᴍᴇɴᴛᴏ • ${cargoPretendido.toUpperCase()}`,
            subtitulo: `\`Candidato: ${interaction.user.tag}\``,
            sectionsBotoes: [secAprovarRec, secRejeitarRec],
            incluirBannerEmbaixo: true,
            registroId: true
          });

          await canalRec.send({
            components: [containerRec],
            flags: MessageFlags.IsComponentsV2
          });
        }

        await registrarLog(interaction.guild, cfg, "CANDIDATURA ENVIADA", "Guarda Real", [
          `\`Candidato:\` ${interaction.user}`,
          `\`Função:\` **${cargoPretendido}**`
        ]);

        return interaction.reply(eph({ content: "Candidatura enviada para avaliação da Guarda Real." }));
      }
    }
  } catch (err) {
    console.error("Erro no Mestre de Mirkwood:", err);
  }
});

client.login(TOKEN);
