/*
 * Idiomas do site: PT (original, escrito no index.html), EN e ES.
 * Cada tradução é procurada pelo texto em português, exatamente como está no HTML
 * (espaços repetidos não importam). Texto sem tradução continua em português.
 * Ao incluir um projeto novo, acrescente aqui as frases dele em "en" e "es".
 */
const TRADUCOES = {
  en: {
    'Pedro Henrique Oliveira da Silva — TI, sistemas e infraestrutura': 'Pedro Henrique Oliveira da Silva — IT, systems and infrastructure',
    'Pular para o conteúdo': 'Skip to content',
    'Projetos': 'Projects',
    'Trajetória': 'Experience',
    'Certificados': 'Certificates',
    'Competências': 'Skills',
    'Contato': 'Contact',
    'Disponível para novas oportunidades': 'Open to new opportunities',
    'Assistente de TI em Curitiba': 'IT Assistant in Curitiba, Brazil',
    'Mantenho sistemas funcionando e construo os que faltam. Faço suporte a usuários e aplicações, cuido de servidores Linux e bancos de dados e desenvolvo os sistemas internos que a Alcatraz Segurança usa todos os dias.':
      'I keep systems running and build the ones that are missing. I support users and applications, look after Linux servers and databases, and develop the internal systems Alcatraz Segurança uses every day.',
    'Gosto de ficar entre as pessoas e a tecnologia: entender o problema de quem usa o sistema, desenhar a solução e colocar para rodar. Hoje faço suporte a usuários e aplicações, cuido de servidores Linux e bancos de dados e desenvolvo sistemas web que já estão em produção.':
      'I like working between people and technology: understanding the problem of whoever uses the system, designing the solution and putting it into production. Today I support users and applications, look after Linux servers and databases, and develop web systems that are already in production.',
    'Estou cursando Sistemas de Informação e meu próximo passo é atuar como analista de sistemas, levantando requisitos, melhorando processos e sustentando as aplicações das quais uma empresa depende. Para chegar lá, estou estudando C# / .NET.':
      'I am studying Information Systems, and my next step is to work as a systems analyst: gathering requirements, improving processes and supporting the applications a company depends on. To get there, I am studying C# / .NET.',
    'Ver projetos': 'See projects',
    '5º B Com · Exército Brasileiro': '5th Signal Battalion · Brazilian Army',
    'Torre de antena VHF': 'VHF antenna tower',
    '2 sistemas': '2 systems',
    'web em produção: um interno da empresa e um SaaS próprio': 'web apps in production: one internal, one SaaS of my own',
    '1 app': '1 app',
    'Android publicado na Google Play': 'Android app published on Google Play',
    'Cursando': 'Studying',
    'Sistemas de Informação na Universidade Positivo': 'Information Systems at Universidade Positivo',
    'O que eu já construí': 'What I have built',
    'Projetos de trabalho aparecem sem telas, código ou dados da empresa.': 'Work projects are shown without company screens, code or data.',
    'Todos': 'All',
    'Sistemas': 'Systems',
    'Infraestrutura': 'Infrastructure',
    'Automação': 'Automation',
    'Dados e IA': 'Data and AI',
    'Em produção': 'In production',
    'Gestão de serviços em campo para empresas de segurança eletrônica': 'Field service management for electronic security companies',
    'Ordens de serviço, agenda, contratos e mapa ao vivo da equipe técnica. Várias empresas usam a mesma instalação, isoladas entre si, e o técnico trabalha pelo app Android, mesmo sem internet.':
      'Work orders, scheduling, contracts and a live map of the field team. Many companies share one installation, isolated from each other, and technicians work from the Android app, even offline.',
    'App do técnico publicado na Google Play': 'Technician app published on Google Play',
    'Docker num servidor Linux, com versão de rollback a cada atualização': 'Docker on a Linux server, with a rollback version for every release',
    'WhatsApp, cobrança online e Sigma Cloud como integrações opcionais': 'WhatsApp, online billing and Sigma Cloud as optional integrations',
    'Abrir astreos.com.br': 'Open astreos.com.br',
    'Mapa ao vivo da equipe': 'Live team map',
    'Sistema de ordens de serviço e helpdesk': 'Work order and helpdesk system',
    'Reconstruí o sistema de chamados que as equipes técnica, comercial e de TI usam todo dia. Entrou em produção em outubro de 2026 no lugar do sistema antigo.':
      'I rebuilt the ticketing system the field, sales and IT teams use every day. It went live in October 2026, replacing the old system.',
    'Helpdesk de TI que substituiu o GLPI, com migração dos chamados': 'IT helpdesk that replaced GLPI, including ticket migration',
    'Integração com a API do Sigma e aviso automático por WhatsApp': 'Integration with the Sigma API and automatic WhatsApp alerts',
    'Deploy com rollback e backup diário criptografado fora do servidor': 'Deploys with rollback and daily encrypted off-server backups',
    'Servidores e acesso seguro': 'Servers and secure access',
    'Virtualização com Proxmox, VMs Ubuntu para aplicação e banco, serviços publicados por Cloudflare Tunnel sem abrir portas e servidor GLPI 11.':
      'Proxmox virtualization, Ubuntu VMs for apps and databases, services published through Cloudflare Tunnel without opening ports, and a GLPI 11 server.',
    'Em andamento': 'In progress',
    'SQL Server para Linux': 'SQL Server to Linux',
    'Migração da base de um sistema de monitoramento de um servidor Windows antigo para SQL Server em Linux. A base já foi restaurada; faltam os acessos e a troca nas estações.':
      'Migrating a monitoring system database from an old Windows server to SQL Server on Linux. The database is restored; logins and workstation switchover are next.',
    'Em uso': 'In use',
    'Ferramenta': 'Tool',
    'Monitor de DVRs': 'DVR monitor',
    'Verifica se os gravadores de câmeras estão online pelo número de série, sem IP, porta ou VPN, e avisa pelo Uptime Kuma quando um cai.':
      'Checks whether camera recorders are online by serial number, with no IP, port or VPN, and alerts through Uptime Kuma when one goes down.',
    'Automações com n8n': 'Automations with n8n',
    'Fluxos entre os sistemas da empresa, em Docker com PostgreSQL num servidor próprio.': 'Workflows between company systems, on Docker with PostgreSQL on our own server.',
    'PC pronto em minutos': 'A PC ready in minutes',
    'Scripts que configuram um computador novo e instalam as impressoras de rede com nomes padronizados.': 'Scripts that set up a new computer and install the network printers with standard names.',
    'Protótipo': 'Prototype',
    'Pessoal': 'Personal',
    'Contador com visão computacional': 'Computer vision counter',
    'Câmera IP e modelo YOLO detectando e contando itens em tempo real, com painel de acompanhamento.': 'IP camera and a YOLO model detecting and counting items in real time, with a monitoring dashboard.',
    'Faculdade': 'University',
    'Análises de Data Science': 'Data Science analyses',
    'Análise exploratória, estatística e clustering com os conjuntos Wine Recognition e Boston Housing.': 'Exploratory analysis, statistics and clustering with the Wine Recognition and Boston Housing datasets.',
    'App Android nativo que bloqueia a seção de vídeos curtos de uma rede social para controlar o tempo de tela.': 'Native Android app that blocks the short-video section of a social network to help control screen time.',
    'Em construção': 'Under construction',
    'Próximos': 'Next',
    'Vem aí': 'Coming soon',
    'API de chamados em C# / .NET com SQL Server': 'Ticketing API in C# / .NET with SQL Server',
    ', para praticar a stack Microsoft': ', to practice the Microsoft stack',
    'Painel em Power BI': 'Power BI dashboard',
    'com chamados por tipo, tempo de atendimento e SLA': 'with tickets by type, response time and SLA',
    'De menor aprendiz a assistente de TI': 'From young apprentice to IT assistant',
    'Comecei no administrativo da Alcatraz e fui assumindo o suporte, os servidores e os sistemas da empresa. No meio do caminho, servi no Exército na área de comunicações.':
      'I started in the Alcatraz office and gradually took over support, servers and the company systems. Along the way, I served in the Army in signals and communications.',
    'Assistente de TI, Alcatraz Segurança': 'IT Assistant, Alcatraz Segurança',
    'Suporte a usuários e aplicações, servidores e bancos de dados, e desenvolvimento dos sistemas internos.': 'User and application support, servers and databases, and development of internal systems.',
    'Auxiliar de TI, Alcatraz Segurança': 'IT Support Technician, Alcatraz Segurança',
    'Suporte Windows e Linux, manutenção de hardware e redes, CFTV e alarmes.': 'Windows and Linux support, hardware and network maintenance, CCTV and alarms.',
    'Serviço Militar, Exército Brasileiro': 'Military Service, Brazilian Army',
    '5º Batalhão de Comunicações: rádio HF/VHF/UHF, satélite e montagem de redes de campanha.': '5th Signal Battalion: HF/VHF/UHF radio, satellite and field network setup.',
    'Menor Aprendiz, Alcatraz Segurança': 'Young Apprentice, Alcatraz Segurança',
    'Apoio administrativo, estoque e as primeiras rotinas de TI.': 'Administrative support, inventory and my first IT tasks.',
    'Cursos concluídos na Alura entre dezembro de 2024 e maio de 2026. Todos podem ser conferidos no certificado oficial.':
      'Courses completed at Alura between December 2024 and May 2026. All of them can be checked on the official certificate.',
    'cursos na Alura': 'courses at Alura',
    'de estudo certificado': 'of certified study',
    'Conferir na Alura': 'Verify on Alura',
    'Outros cursos': 'Other courses',
    'IPv4 e fundamentos de redes (Escom)': 'IPv4 and networking fundamentals (Escom)',
    'Introdução ao Linux (Escom)': 'Introduction to Linux (Escom)',
    'Instalação de CFTV, alarmes e sensores': 'CCTV, alarm and sensor installation',
    'C#: criando sua primeira aplicação': 'C#: building your first application',
    'Pensamento computacional: fundamentos da computação e lógica de programação': 'Computational thinking: computing fundamentals and programming logic',
    'DevOps e redes': 'DevOps and networking',
    'Redes: dos conceitos iniciais à criação de uma intranet': 'Networking: from the basics to building an intranet',
    'Git e GitHub: controle e compartilhe seu código': 'Git and GitHub: version and share your code',
    'Inteligência artificial e automação': 'Artificial intelligence and automation',
    'LangChain: criando chatbots inteligentes com RAG': 'LangChain: building smart chatbots with RAG',
    'Automação de fluxos: integrando n8n e IA': 'Workflow automation: integrating n8n and AI',
    'Copilot Studio: fundamentos e automação': 'Copilot Studio: fundamentals and automation',
    'Copilot Studio: criando solução multiagentes': 'Copilot Studio: building a multi-agent solution',
    'Carreira Especialista em IA: primeiros passos': 'AI Specialist career: first steps',
    'Make: automatizando respostas de clientes': 'Make: automating customer replies',
    'Dados': 'Data',
    'Apache Airflow: orquestrando seu primeiro pipeline de dados': 'Apache Airflow: orchestrating your first data pipeline',
    'Design e apresentações': 'Design and presentations',
    'Design gráfico: design de apresentações': 'Graphic design: presentation design',
    'PowerPoint: criando apresentações de alto impacto': 'PowerPoint: creating high-impact presentations',
    'Negócios': 'Business',
    'Startupismo: comece do jeito certo': 'Startups: start the right way',
    'Inglês': 'English',
    'A1 Iniciante: pedindo ajuda e fazendo convites': 'A1 Beginner: asking for help and making invitations',
    'A1 Iniciante: conhecendo novas pessoas': 'A1 Beginner: meeting new people',
    'Com o que eu trabalho': 'What I work with',
    'Suporte e operação': 'Support and operations',
    'Atendimento a usuários e aplicações, Windows e Linux, helpdesk por chamados no GLPI, monitoramento com Uptime Kuma e documentação de procedimentos.':
      'User and application support, Windows and Linux, GLPI ticket helpdesk, Uptime Kuma monitoring and process documentation.',
    'Banco de dados': 'Databases',
    'SQL, MariaDB e MySQL, SQL Server, PostgreSQL, backup e restauração.': 'SQL, MariaDB and MySQL, SQL Server, PostgreSQL, backup and restore.',
    'Desenvolvimento': 'Development',
    'TypeScript, Node.js com NestJS, React, Python, PowerShell, Git e desenvolvimento assistido por IA.': 'TypeScript, Node.js with NestJS, React, Python, PowerShell, Git and AI-assisted development.',
    'Ubuntu Server, Docker, Proxmox, redes IPv4, Cloudflare, CFTV e alarmes.': 'Ubuntu Server, Docker, Proxmox, IPv4 networking, Cloudflare, CCTV and alarms.',
    'Estudando agora': 'Currently studying',
    'Vamos conversar?': "Let's talk?",
    '© 2026 Pedro Henrique Oliveira da Silva, Curitiba – PR': '© 2026 Pedro Henrique Oliveira da Silva, Curitiba, Brazil',
    // atributos
    'Seções': 'Sections',
    'Foto de Pedro Henrique': 'Photo of Pedro Henrique',
    'Filtrar projetos': 'Filter projects',
    'Tela do mapa ao vivo do Astreos, com técnicos e ordens de serviço espalhados por Curitiba': 'Astreos live map screen, with technicians and work orders across Curitiba',
    'Certificados da Alura, clique para conferir cada um': 'Alura certificates, click to verify each one',
    'Site móvel': 'Mobile radio site',
    'Qualificação profissional, cursos de tecnologia e formação complementar.': 'Professional qualification, technology courses and further training.',
    'Certificado de Operador de Comunicações (QM 1174), Exército Brasileiro': 'Communications Operator certificate (QM 1174), Brazilian Army',
    'Operador de Comunicações (QM 1174)': 'Communications Operator (QM 1174)',
    'Exército Brasileiro · Ministério do Trabalho · dez/2025': 'Brazilian Army · Ministry of Labour · Dec 2025',
    'Qualificação profissional reconhecida pelo Ministério do Trabalho: antenas e propagação, rádio, comunicação satelital, informática e manutenção de material de comunicações.':
      'Professional qualification recognized by the Brazilian Ministry of Labour: antennas and propagation, radio, satellite communications, IT and maintenance of communications equipment.',
    'Certificado Linux Essentials, Cisco Networking Academy': 'Linux Essentials certificate, Cisco Networking Academy',
    'Cisco Networking Academy · Universidade Positivo · nov/2025': 'Cisco Networking Academy · Universidade Positivo · Nov 2025',
    'Certificado Fundamentos de TI: hardware e software, Fundação Bradesco': 'IT Fundamentals: hardware and software certificate, Fundação Bradesco',
    'Fundamentos de TI: hardware e software': 'IT Fundamentals: hardware and software',
    'Fundação Bradesco · mai/2024 · 7 h': 'Fundação Bradesco · May 2024 · 7 h',
    'Energia solar fotovoltaica': 'Solar photovoltaic energy',
    'Oratória': 'Public speaking',
    'Certificado de Instalador de Sistemas Fotovoltaicos, SENAI': 'Photovoltaic Systems Installer certificate, SENAI',
    'Instalador de Sistemas Fotovoltaicos': 'Photovoltaic Systems Installer',
    'SENAI · Qualificação profissional · nov/2025': 'SENAI · Professional qualification · Nov 2025',
    'Idioma': 'Language',
  },

  es: {
    'Pedro Henrique Oliveira da Silva — TI, sistemas e infraestrutura': 'Pedro Henrique Oliveira da Silva — TI, sistemas e infraestructura',
    'Pular para o conteúdo': 'Ir al contenido',
    'Projetos': 'Proyectos',
    'Trajetória': 'Trayectoria',
    'Certificados': 'Certificados',
    'Competências': 'Habilidades',
    'Contato': 'Contacto',
    'Disponível para novas oportunidades': 'Disponible para nuevas oportunidades',
    'Assistente de TI em Curitiba': 'Asistente de TI en Curitiba, Brasil',
    'Mantenho sistemas funcionando e construo os que faltam. Faço suporte a usuários e aplicações, cuido de servidores Linux e bancos de dados e desenvolvo os sistemas internos que a Alcatraz Segurança usa todos os dias.':
      'Mantengo los sistemas funcionando y construyo los que faltan. Doy soporte a usuarios y aplicaciones, administro servidores Linux y bases de datos y desarrollo los sistemas internos que Alcatraz Segurança usa todos los días.',
    'Gosto de ficar entre as pessoas e a tecnologia: entender o problema de quem usa o sistema, desenhar a solução e colocar para rodar. Hoje faço suporte a usuários e aplicações, cuido de servidores Linux e bancos de dados e desenvolvo sistemas web que já estão em produção.':
      'Me gusta estar entre las personas y la tecnología: entender el problema de quien usa el sistema, diseñar la solución y ponerla en marcha. Hoy doy soporte a usuarios y aplicaciones, administro servidores Linux y bases de datos y desarrollo sistemas web que ya están en producción.',
    'Estou cursando Sistemas de Informação e meu próximo passo é atuar como analista de sistemas, levantando requisitos, melhorando processos e sustentando as aplicações das quais uma empresa depende. Para chegar lá, estou estudando C# / .NET.':
      'Estoy cursando Sistemas de Información y mi próximo paso es trabajar como analista de sistemas: levantar requisitos, mejorar procesos y sostener las aplicaciones de las que depende una empresa. Para llegar allí, estoy estudiando C# / .NET.',
    'Ver projetos': 'Ver proyectos',
    '5º B Com · Exército Brasileiro': '5.º Batallón de Comunicaciones · Ejército Brasileño',
    'Torre de antena VHF': 'Torre de antena VHF',
    '2 sistemas': '2 sistemas',
    'web em produção: um interno da empresa e um SaaS próprio': 'web en producción: uno interno de la empresa y un SaaS propio',
    '1 app': '1 app',
    'Android publicado na Google Play': 'Android publicada en Google Play',
    'Cursando': 'Cursando',
    'Sistemas de Informação na Universidade Positivo': 'Sistemas de Información en la Universidade Positivo',
    'O que eu já construí': 'Lo que he construido',
    'Projetos de trabalho aparecem sem telas, código ou dados da empresa.': 'Los proyectos de trabajo se muestran sin pantallas, código ni datos de la empresa.',
    'Todos': 'Todos',
    'Sistemas': 'Sistemas',
    'Infraestrutura': 'Infraestructura',
    'Automação': 'Automatización',
    'Dados e IA': 'Datos e IA',
    'Em produção': 'En producción',
    'Gestão de serviços em campo para empresas de segurança eletrônica': 'Gestión de servicios en campo para empresas de seguridad electrónica',
    'Ordens de serviço, agenda, contratos e mapa ao vivo da equipe técnica. Várias empresas usam a mesma instalação, isoladas entre si, e o técnico trabalha pelo app Android, mesmo sem internet.':
      'Órdenes de servicio, agenda, contratos y mapa en vivo del equipo técnico. Varias empresas usan la misma instalación, aisladas entre sí, y el técnico trabaja desde la app Android, incluso sin internet.',
    'App do técnico publicado na Google Play': 'App del técnico publicada en Google Play',
    'Docker num servidor Linux, com versão de rollback a cada atualização': 'Docker en un servidor Linux, con versión de rollback en cada actualización',
    'WhatsApp, cobrança online e Sigma Cloud como integrações opcionais': 'WhatsApp, cobro en línea y Sigma Cloud como integraciones opcionales',
    'Abrir astreos.com.br': 'Abrir astreos.com.br',
    'Mapa ao vivo da equipe': 'Mapa en vivo del equipo',
    'Sistema de ordens de serviço e helpdesk': 'Sistema de órdenes de servicio y helpdesk',
    'Reconstruí o sistema de chamados que as equipes técnica, comercial e de TI usam todo dia. Entrou em produção em outubro de 2026 no lugar do sistema antigo.':
      'Reconstruí el sistema de tickets que los equipos técnico, comercial y de TI usan todos los días. Entró en producción en octubre de 2026 en lugar del sistema antiguo.',
    'Helpdesk de TI que substituiu o GLPI, com migração dos chamados': 'Helpdesk de TI que reemplazó a GLPI, con migración de los tickets',
    'Integração com a API do Sigma e aviso automático por WhatsApp': 'Integración con la API de Sigma y aviso automático por WhatsApp',
    'Deploy com rollback e backup diário criptografado fora do servidor': 'Despliegue con rollback y respaldo diario cifrado fuera del servidor',
    'Servidores e acesso seguro': 'Servidores y acceso seguro',
    'Virtualização com Proxmox, VMs Ubuntu para aplicação e banco, serviços publicados por Cloudflare Tunnel sem abrir portas e servidor GLPI 11.':
      'Virtualización con Proxmox, VMs Ubuntu para aplicaciones y bases de datos, servicios publicados con Cloudflare Tunnel sin abrir puertos y servidor GLPI 11.',
    'Em andamento': 'En curso',
    'SQL Server para Linux': 'SQL Server a Linux',
    'Migração da base de um sistema de monitoramento de um servidor Windows antigo para SQL Server em Linux. A base já foi restaurada; faltam os acessos e a troca nas estações.':
      'Migración de la base de datos de un sistema de monitoreo desde un servidor Windows antiguo a SQL Server en Linux. La base ya está restaurada; faltan los accesos y el cambio en las estaciones.',
    'Em uso': 'En uso',
    'Ferramenta': 'Herramienta',
    'Monitor de DVRs': 'Monitor de DVR',
    'Verifica se os gravadores de câmeras estão online pelo número de série, sem IP, porta ou VPN, e avisa pelo Uptime Kuma quando um cai.':
      'Verifica si los grabadores de cámaras están en línea por número de serie, sin IP, puerto ni VPN, y avisa por Uptime Kuma cuando uno se cae.',
    'Automações com n8n': 'Automatizaciones con n8n',
    'Fluxos entre os sistemas da empresa, em Docker com PostgreSQL num servidor próprio.': 'Flujos entre los sistemas de la empresa, en Docker con PostgreSQL en un servidor propio.',
    'PC pronto em minutos': 'PC listo en minutos',
    'Scripts que configuram um computador novo e instalam as impressoras de rede com nomes padronizados.': 'Scripts que configuran un computador nuevo e instalan las impresoras de red con nombres estandarizados.',
    'Protótipo': 'Prototipo',
    'Pessoal': 'Personal',
    'Contador com visão computacional': 'Contador con visión por computadora',
    'Câmera IP e modelo YOLO detectando e contando itens em tempo real, com painel de acompanhamento.': 'Cámara IP y modelo YOLO que detectan y cuentan objetos en tiempo real, con panel de seguimiento.',
    'Faculdade': 'Universidad',
    'Análises de Data Science': 'Análisis de Data Science',
    'Análise exploratória, estatística e clustering com os conjuntos Wine Recognition e Boston Housing.': 'Análisis exploratorio, estadística y clustering con los conjuntos Wine Recognition y Boston Housing.',
    'App Android nativo que bloqueia a seção de vídeos curtos de uma rede social para controlar o tempo de tela.': 'App Android nativa que bloquea la sección de videos cortos de una red social para controlar el tiempo de pantalla.',
    'Em construção': 'En construcción',
    'Próximos': 'Próximos',
    'Vem aí': 'Próximamente',
    'API de chamados em C# / .NET com SQL Server': 'API de tickets en C# / .NET con SQL Server',
    ', para praticar a stack Microsoft': ', para practicar el stack de Microsoft',
    'Painel em Power BI': 'Panel en Power BI',
    'com chamados por tipo, tempo de atendimento e SLA': 'con tickets por tipo, tiempo de atención y SLA',
    'De menor aprendiz a assistente de TI': 'De aprendiz a asistente de TI',
    'Comecei no administrativo da Alcatraz e fui assumindo o suporte, os servidores e os sistemas da empresa. No meio do caminho, servi no Exército na área de comunicações.':
      'Empecé en el área administrativa de Alcatraz y fui asumiendo el soporte, los servidores y los sistemas de la empresa. En el camino, serví en el Ejército en el área de comunicaciones.',
    'Assistente de TI, Alcatraz Segurança': 'Asistente de TI, Alcatraz Segurança',
    'Suporte a usuários e aplicações, servidores e bancos de dados, e desenvolvimento dos sistemas internos.': 'Soporte a usuarios y aplicaciones, servidores y bases de datos, y desarrollo de los sistemas internos.',
    'Auxiliar de TI, Alcatraz Segurança': 'Auxiliar de TI, Alcatraz Segurança',
    'Suporte Windows e Linux, manutenção de hardware e redes, CFTV e alarmes.': 'Soporte Windows y Linux, mantenimiento de hardware y redes, CCTV y alarmas.',
    'Serviço Militar, Exército Brasileiro': 'Servicio Militar, Ejército Brasileño',
    '5º Batalhão de Comunicações: rádio HF/VHF/UHF, satélite e montagem de redes de campanha.': '5.º Batallón de Comunicaciones: radio HF/VHF/UHF, satélite y montaje de redes de campaña.',
    'Menor Aprendiz, Alcatraz Segurança': 'Aprendiz, Alcatraz Segurança',
    'Apoio administrativo, estoque e as primeiras rotinas de TI.': 'Apoyo administrativo, inventario y mis primeras tareas de TI.',
    'Cursos concluídos na Alura entre dezembro de 2024 e maio de 2026. Todos podem ser conferidos no certificado oficial.':
      'Cursos completados en Alura entre diciembre de 2024 y mayo de 2026. Todos se pueden verificar en el certificado oficial.',
    'cursos na Alura': 'cursos en Alura',
    'de estudo certificado': 'de estudio certificado',
    'Conferir na Alura': 'Verificar en Alura',
    'Outros cursos': 'Otros cursos',
    'IPv4 e fundamentos de redes (Escom)': 'IPv4 y fundamentos de redes (Escom)',
    'Introdução ao Linux (Escom)': 'Introducción a Linux (Escom)',
    'Instalação de CFTV, alarmes e sensores': 'Instalación de CCTV, alarmas y sensores',
    'C#: criando sua primeira aplicação': 'C#: creando tu primera aplicación',
    'Pensamento computacional: fundamentos da computação e lógica de programação': 'Pensamiento computacional: fundamentos de la computación y lógica de programación',
    'DevOps e redes': 'DevOps y redes',
    'Redes: dos conceitos iniciais à criação de uma intranet': 'Redes: de los conceptos iniciales a la creación de una intranet',
    'Git e GitHub: controle e compartilhe seu código': 'Git y GitHub: controla y comparte tu código',
    'Inteligência artificial e automação': 'Inteligencia artificial y automatización',
    'LangChain: criando chatbots inteligentes com RAG': 'LangChain: creando chatbots inteligentes con RAG',
    'Automação de fluxos: integrando n8n e IA': 'Automatización de flujos: integrando n8n e IA',
    'Copilot Studio: fundamentos e automação': 'Copilot Studio: fundamentos y automatización',
    'Copilot Studio: criando solução multiagentes': 'Copilot Studio: creando una solución multiagente',
    'Carreira Especialista em IA: primeiros passos': 'Carrera Especialista en IA: primeros pasos',
    'Make: automatizando respostas de clientes': 'Make: automatizando respuestas a clientes',
    'Dados': 'Datos',
    'Apache Airflow: orquestrando seu primeiro pipeline de dados': 'Apache Airflow: orquestando tu primer pipeline de datos',
    'Design e apresentações': 'Diseño y presentaciones',
    'Design gráfico: design de apresentações': 'Diseño gráfico: diseño de presentaciones',
    'PowerPoint: criando apresentações de alto impacto': 'PowerPoint: creando presentaciones de alto impacto',
    'Negócios': 'Negocios',
    'Startupismo: comece do jeito certo': 'Startups: empieza de la forma correcta',
    'Inglês': 'Inglés',
    'A1 Iniciante: pedindo ajuda e fazendo convites': 'A1 Principiante: pedir ayuda y hacer invitaciones',
    'A1 Iniciante: conhecendo novas pessoas': 'A1 Principiante: conocer gente nueva',
    'Com o que eu trabalho': 'Con qué trabajo',
    'Suporte e operação': 'Soporte y operación',
    'Atendimento a usuários e aplicações, Windows e Linux, helpdesk por chamados no GLPI, monitoramento com Uptime Kuma e documentação de procedimentos.':
      'Atención a usuarios y aplicaciones, Windows y Linux, helpdesk por tickets en GLPI, monitoreo con Uptime Kuma y documentación de procedimientos.',
    'Banco de dados': 'Bases de datos',
    'SQL, MariaDB e MySQL, SQL Server, PostgreSQL, backup e restauração.': 'SQL, MariaDB y MySQL, SQL Server, PostgreSQL, respaldo y restauración.',
    'Desenvolvimento': 'Desarrollo',
    'TypeScript, Node.js com NestJS, React, Python, PowerShell, Git e desenvolvimento assistido por IA.': 'TypeScript, Node.js con NestJS, React, Python, PowerShell, Git y desarrollo asistido por IA.',
    'Ubuntu Server, Docker, Proxmox, redes IPv4, Cloudflare, CFTV e alarmes.': 'Ubuntu Server, Docker, Proxmox, redes IPv4, Cloudflare, CCTV y alarmas.',
    'Estudando agora': 'Estudiando ahora',
    'Vamos conversar?': '¿Hablamos?',
    '© 2026 Pedro Henrique Oliveira da Silva, Curitiba – PR': '© 2026 Pedro Henrique Oliveira da Silva, Curitiba, Brasil',
    // atributos
    'Seções': 'Secciones',
    'Foto de Pedro Henrique': 'Foto de Pedro Henrique',
    'Filtrar projetos': 'Filtrar proyectos',
    'Tela do mapa ao vivo do Astreos, com técnicos e ordens de serviço espalhados por Curitiba': 'Pantalla del mapa en vivo de Astreos, con técnicos y órdenes de servicio en Curitiba',
    'Certificados da Alura, clique para conferir cada um': 'Certificados de Alura, haz clic para verificar cada uno',
    'Site móvel': 'Sitio móvil de radio',
    'Qualificação profissional, cursos de tecnologia e formação complementar.': 'Cualificación profesional, cursos de tecnología y formación complementaria.',
    'Certificado de Operador de Comunicações (QM 1174), Exército Brasileiro': 'Certificado de Operador de Comunicaciones (QM 1174), Ejército Brasileño',
    'Operador de Comunicações (QM 1174)': 'Operador de Comunicaciones (QM 1174)',
    'Exército Brasileiro · Ministério do Trabalho · dez/2025': 'Ejército Brasileño · Ministerio de Trabajo · dic/2025',
    'Qualificação profissional reconhecida pelo Ministério do Trabalho: antenas e propagação, rádio, comunicação satelital, informática e manutenção de material de comunicações.':
      'Cualificación profesional reconocida por el Ministerio de Trabajo de Brasil: antenas y propagación, radio, comunicación satelital, informática y mantenimiento de material de comunicaciones.',
    'Certificado Linux Essentials, Cisco Networking Academy': 'Certificado Linux Essentials, Cisco Networking Academy',
    'Cisco Networking Academy · Universidade Positivo · nov/2025': 'Cisco Networking Academy · Universidade Positivo · nov/2025',
    'Certificado Fundamentos de TI: hardware e software, Fundação Bradesco': 'Certificado Fundamentos de TI: hardware y software, Fundação Bradesco',
    'Fundamentos de TI: hardware e software': 'Fundamentos de TI: hardware y software',
    'Fundação Bradesco · mai/2024 · 7 h': 'Fundação Bradesco · may/2024 · 7 h',
    'Energia solar fotovoltaica': 'Energía solar fotovoltaica',
    'Oratória': 'Oratoria',
    'Certificado de Instalador de Sistemas Fotovoltaicos, SENAI': 'Certificado de Instalador de Sistemas Fotovoltaicos, SENAI',
    'Instalador de Sistemas Fotovoltaicos': 'Instalador de Sistemas Fotovoltaicos',
    'SENAI · Qualificação profissional · nov/2025': 'SENAI · Cualificación profesional · nov/2025',
    'Idioma': 'Idioma',
  },
};

// Meses e palavras soltas das datas ("mai/2026 · 8 h", "jun/2026 – hoje")
const MESES = {
  en: { jan: 'Jan', fev: 'Feb', mar: 'Mar', abr: 'Apr', mai: 'May', jun: 'Jun', jul: 'Jul', ago: 'Aug', set: 'Sep', out: 'Oct', nov: 'Nov', dez: 'Dec', hoje: 'present' },
  es: { jan: 'ene', fev: 'feb', mar: 'mar', abr: 'abr', mai: 'may', jun: 'jun', jul: 'jul', ago: 'ago', set: 'sep', out: 'oct', nov: 'nov', dez: 'dic', hoje: 'hoy' },
};

(() => {
  const IDIOMAS = ['pt', 'en', 'es'];
  const original = new Map(); // nó → texto em português
  const originalAttr = new Map(); // elemento → { atributo: texto }
  const norm = (t) => t.replace(/\s+/g, ' ').trim();

  function traduzir(texto, lang) {
    if (lang === 'pt') return texto;
    const d = TRADUCOES[lang];
    const n = norm(texto);
    if (d[n]) return d[n];
    // "Certificado Alura: <curso>"
    if (n.startsWith('Certificado Alura: ')) {
      const curso = n.slice(19);
      return `${lang === 'en' ? 'Alura certificate' : 'Certificado de Alura'}: ${d[curso] || curso}`;
    }
    // datas: "mai/2026 · 8 h", "jun/2026 – hoje"
    if (/^(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\//.test(n)) {
      return n.replace(/\b(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez|hoje)\b/g, (m) => MESES[lang][m]);
    }
    return null;
  }

  function aplicar(lang) {
    // textos
    const andar = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (no) => (no.parentElement.closest('script, style') || !no.nodeValue.trim() ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    for (let no = andar.nextNode(); no; no = andar.nextNode()) {
      if (!original.has(no)) original.set(no, no.nodeValue);
      const pt = original.get(no);
      const t = traduzir(pt, lang);
      if (t === null || lang === 'pt') { no.nodeValue = pt; continue; }
      const antes = pt.match(/^\s*/)[0];
      const depois = pt.match(/\s*$/)[0];
      no.nodeValue = antes + t + depois;
    }
    // atributos
    document.querySelectorAll('[alt], [aria-label], [title]').forEach((el) => {
      if (el.closest('.idiomas')) return;
      if (!originalAttr.has(el)) {
        const o = {};
        ['alt', 'aria-label', 'title'].forEach((a) => { if (el.hasAttribute(a) && el.getAttribute(a)) o[a] = el.getAttribute(a); });
        originalAttr.set(el, o);
      }
      const o = originalAttr.get(el);
      for (const a in o) el.setAttribute(a, lang === 'pt' ? o[a] : traduzir(o[a], lang) || o[a]);
    });
    // título da aba
    if (!original.has(document)) original.set(document, document.title);
    document.title = lang === 'pt' ? original.get(document) : traduzir(original.get(document), lang) || original.get(document);

    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
    document.querySelectorAll('.idiomas button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    // a pílula do menu muda de largura com o texto: recalcula
    window.dispatchEvent(new Event('idioma'));
  }

  function inicial() {
    const daUrl = new URLSearchParams(location.search).get('lang');
    if (IDIOMAS.includes(daUrl)) return daUrl;
    try { const salvo = localStorage.getItem('idioma'); if (IDIOMAS.includes(salvo)) return salvo; } catch (e) { /* sem armazenamento */ }
    return 'pt';
  }

  document.querySelectorAll('.idiomas button').forEach((b) => b.addEventListener('click', () => {
    const lang = b.dataset.lang;
    try { localStorage.setItem('idioma', lang); } catch (e) { /* sem armazenamento */ }
    const url = new URL(location.href);
    if (lang === 'pt') url.searchParams.delete('lang'); else url.searchParams.set('lang', lang);
    history.replaceState(null, '', url);
    aplicar(lang);
  }));

  const lang = inicial();
  if (lang !== 'pt') aplicar(lang);
  else document.querySelectorAll('.idiomas button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === 'pt')));
})();
