export type Lang = 'pt' | 'en';

export const DICTIONARY: Record<string, { pt: string; en: string }> = {
  // Navigation
  'Home': { pt: 'Início', en: 'Home' },
  'Início': { pt: 'Início', en: 'Home' },
  'About': { pt: 'Sobre nós', en: 'About us' },
  'About Us': { pt: 'Sobre nós', en: 'About us' },
  'Sobre': { pt: 'Sobre nós', en: 'About us' },
  'Sobre Nós': { pt: 'Sobre nós', en: 'About us' },
  'Energia': { pt: 'Energia', en: 'Energy' },
  'Energy': { pt: 'Energia', en: 'Energy' },
  'Engenharia': { pt: 'Engenharia', en: 'Engineering' },
  'Engineering': { pt: 'Engenharia', en: 'Engineering' },
  'Service': { pt: 'Serviços', en: 'Services' },
  'Services': { pt: 'Serviços', en: 'Services' },
  'Serviço': { pt: 'Serviços', en: 'Services' },
  'Serviços': { pt: 'Serviços', en: 'Services' },
  'Project': { pt: 'Projetos', en: 'Projects' },
  'Projects': { pt: 'Projetos', en: 'Projects' },
  'Projeto': { pt: 'Projetos', en: 'Projects' },
  'Projetos': { pt: 'Projetos', en: 'Projects' },
  'Contact': { pt: 'Contacto', en: 'Contact' },
  'Contact Us': { pt: 'Contacte-nos', en: 'Contact us' },
  'Contacto': { pt: 'Contacto', en: 'Contact' },
  'Contacte-nos': { pt: 'Contacte-nos', en: 'Contact us' },
  'Pricing / Packages': { pt: 'Preços / pacotes', en: 'Pricing / packages' },
  'Preços / Pacotes': { pt: 'Preços / pacotes', en: 'Pricing / packages' },
  'FAQ': { pt: 'Perguntas frequentes', en: 'FAQ' },
  'Perguntas Frequentes': { pt: 'Perguntas frequentes', en: 'FAQ' },
  'Blog': { pt: 'Blog', en: 'Blog' },

  // Buttons & CTAs
  'Request a Proposal': { pt: 'Solicitar proposta', en: 'Request a proposal' },
  'Solicitar Proposta': { pt: 'Solicitar proposta', en: 'Request a proposal' },
  'View Projects': { pt: 'Ver projetos', en: 'View projects' },
  'Ver Projetos': { pt: 'Ver projetos', en: 'View projects' },
  'Learn More': { pt: 'Saber mais', en: 'Learn more' },
  'Saber Mais': { pt: 'Saber mais', en: 'Learn more' },
  'Fale Connosco': { pt: 'Fale connosco', en: 'Contact us' },
  'Read More': { pt: 'Ler mais', en: 'Read more' },
  'Ler Mais': { pt: 'Ler mais', en: 'Read more' },
  'Read Article': { pt: 'Ler artigo', en: 'Read article' },
  'Ler Artigo': { pt: 'Ler artigo', en: 'Read article' },
  'Send Message': { pt: 'Enviar mensagem', en: 'Send message' },
  'Enviar Mensagem': { pt: 'Enviar mensagem', en: 'Send message' },
  'Send Another Message': { pt: 'Enviar outra mensagem', en: 'Send another message' },
  'Enviar Outra Mensagem': { pt: 'Enviar outra mensagem', en: 'Send another message' },
  'Solar Simulator →': { pt: 'Simulador solar →', en: 'Solar simulator →' },
  'Simulador Solar →': { pt: 'Simulador solar →', en: 'Solar simulator →' },
  'Solar Simulator &rarr;': { pt: 'Simulador solar &rarr;', en: 'Solar simulator &rarr;' },

  // Hero Section
  'Energia que faz diferença': {
    pt: 'Energia que faz diferença',
    en: 'Energy that makes a difference'
  },
  'Energy that makes a difference': {
    pt: 'Energia que faz diferença',
    en: 'Energy that makes a difference'
  },
  'Acreditamos que a energia pode transformar vidas. Por isso, trabalhamos para levar soluções energéticas a empresas, famílias e comunidades, contribuindo para novas oportunidades e um futuro mais digno.': {
    pt: 'Acreditamos que a energia pode transformar vidas. Por isso, trabalhamos para levar soluções energéticas a empresas, famílias e comunidades, contribuindo para novas oportunidades e um futuro mais digno.',
    en: 'We believe energy can transform lives. That is why we work to bring energy solutions to businesses, families, and communities, contributing to new opportunities and a more dignified future.'
  },
  'We believe energy can transform lives. That is why we work to bring energy solutions to businesses, families, and communities, contributing to new opportunities and a more dignified future.': {
    pt: 'Acreditamos que a energia pode transformar vidas. Por isso, trabalhamos para levar soluções energéticas a empresas, famílias e comunidades, contribuindo para novas oportunidades e um futuro mais digno.',
    en: 'We believe energy can transform lives. That is why we work to bring energy solutions to businesses, families, and communities, contributing to new opportunities and a more dignified future.'
  },
  'Projects Delivered': { pt: 'Projetos entregues', en: 'Projects delivered' },
  'Projetos Entregues': { pt: 'Projetos entregues', en: 'Projects delivered' },
  'Hybrid & Off-Grid Specialists': { pt: 'Especialistas híbridos e off-grid', en: 'Hybrid & off-grid specialists' },
  'Especialistas Híbridos & Off-Grid': { pt: 'Especialistas híbridos e off-grid', en: 'Hybrid & off-grid specialists' },
  'Operations Across Mozambique': { pt: 'Operações em Moçambique', en: 'Operations across Mozambique' },
  'Operações em Moçambique': { pt: 'Operações em Moçambique', en: 'Operations across Mozambique' },

  // Quem Somos Section
  'Quem Somos': { pt: 'Quem somos', en: 'About us' },
  'Company Overview': { pt: 'Quem somos', en: 'Company overview' },
  'Somos uma empresa de engenharia que acredita no valor de fazer bem as coisas.': {
    pt: 'Somos uma empresa de engenharia que acredita no valor de fazer bem as coisas.',
    en: 'We are an engineering company that believes in the value of doing things right.'
  },
  'We are an engineering company that believes in the value of doing things right.': {
    pt: 'Somos uma empresa de engenharia que acredita no valor de fazer bem as coisas.',
    en: 'We are an engineering company that believes in the value of doing things right.'
  },
  'A LECASU é uma empresa moçambicana dedicada ao desenvolvimento de soluções de energia e engenharia eléctrica para clientes residenciais, comerciais, industriais e institucionais.': {
    pt: 'A LECASU é uma empresa moçambicana dedicada ao desenvolvimento de soluções de energia e engenharia eléctrica para clientes residenciais, comerciais, industriais e institucionais.',
    en: 'LECASU is a Mozambican company dedicated to the development of energy and electrical engineering solutions for residential, commercial, industrial and institutional clients.'
  },
  'Trabalhamos em cada projecto com um objectivo claro: compreender as necessidades do cliente e encontrar uma solução técnica que seja segura, viável e duradoura.': {
    pt: 'Trabalhamos em cada projecto com um objectivo claro: compreender as necessidades do cliente e encontrar uma solução técnica que seja segura, viável e duradoura.',
    en: 'We work on each project with a clear goal: to understand client needs and find a technical solution that is safe, viable, and durable.'
  },
  'A nossa actividade abrange estudos e projectos de engenharia, sistemas solares fotovoltaicos, soluções híbridas, instalações eléctricas, manutenção e assistência técnica.': {
    pt: 'A nossa actividade abrange estudos e projectos de engenharia, sistemas solares fotovoltaicos, soluções híbridas, instalações eléctricas, manutenção e assistência técnica.',
    en: 'Our activity spans engineering studies and designs, solar photovoltaic systems, hybrid solutions, electrical installations, maintenance, and technical assistance.'
  },
  'Acreditamos que um bom projecto não termina com a entrega dos equipamentos. É preciso acompanhar, resolver problemas e garantir que o investimento continua a produzir resultados.': {
    pt: 'Acreditamos que um bom projecto não termina com a entrega dos equipamentos. É preciso acompanhar, resolver problemas e garantir que o investimento continua a produzir resultados.',
    en: 'We believe a good project does not end with equipment delivery. It requires follow-through, problem-solving, and ensuring the investment continues producing results.'
  },
  'É assim que queremos construir a nossa história: um projecto, um cliente e uma relação de confiança de cada vez.': {
    pt: 'É assim que queremos construir a nossa história: um projecto, um cliente e uma relação de confiança de cada vez.',
    en: 'This is how we want to build our history: one project, one client, and one relationship of trust at a time.'
  },
  'Solar & Híbrido': { pt: 'Solar e híbrido', en: 'Solar & hybrid' },

  // Soluções / What We Deliver Section
  'What We Deliver': { pt: 'O que oferecemos', en: 'What we deliver' },
  'O Que Oferecemos': { pt: 'O que oferecemos', en: 'What we deliver' },
  'Engineered for Maximum Energy Reliability': {
    pt: 'Engenharia para máxima confiabilidade energética',
    en: 'Engineered for maximum energy reliability'
  },
  'Engenharia para Máxima Confiabilidade Energética': {
    pt: 'Engenharia para máxima confiabilidade energética',
    en: 'Engineered for maximum energy reliability'
  },
  'Decarbonization requires balance between legacy systems and emerging technologies. Between the environment and business economies.': {
    pt: 'A descarbonização exige equilíbrio entre sistemas legados e tecnologias emergentes. Entre o meio ambiente e a economia empresarial.',
    en: 'Decarbonization requires balance between legacy systems and emerging technologies. Between the environment and business economies.'
  },
  'Residential Solar': { pt: 'Solar residencial', en: 'Residential solar' },
  'Solar Residencial': { pt: 'Solar residencial', en: 'Residential solar' },
  'Advanced solar arrays tailored for modern homeowners who prioritize sustainability and economic independence.': {
    pt: 'Sistemas solares avançados concebidos para residências modernas que priorizam sustentabilidade e independência económica.',
    en: 'Advanced solar arrays tailored for modern homeowners who prioritize sustainability and economic independence.'
  },
  'Commercial Solar': { pt: 'Energia solar e sistemas híbridos', en: 'Solar energy & hybrid systems' },
  'Energia Solar e Sistemas Híbridos': {
    pt: 'Energia solar e sistemas híbridos',
    en: 'Solar energy & hybrid systems'
  },
  'Solar Energy & Hybrid Systems': {
    pt: 'Energia solar e sistemas híbridos',
    en: 'Solar energy & hybrid systems'
  },
  'Ajudamos famílias e empresas a produzir e gerir a sua própria energia, com soluções solares e híbridas adaptadas às suas necessidades.': {
    pt: 'Ajudamos famílias e empresas a produzir e gerir a sua própria energia, com soluções solares e híbridas adaptadas às suas necessidades.',
    en: 'We help families and businesses produce and manage their own power, with solar and hybrid solutions tailored to their needs.'
  },
  'Para as empresas, procuramos transformar os custos de energia numa oportunidade de poupança, eficiência e maior competitividade.': {
    pt: 'Para as empresas, procuramos transformar os custos de energia numa oportunidade de poupança, eficiência e maior competitividade.',
    en: 'For businesses, we seek to transform energy expenses into an opportunity for savings, efficiency, and enhanced competitiveness.'
  },
  'O nosso objectivo é oferecer soluções que façam sentido, tanto do ponto de vista técnico como económico.': {
    pt: 'O nosso objectivo é oferecer soluções que façam sentido, tanto do ponto de vista técnico como económico.',
    en: 'Our goal is to deliver solutions that make sense, both from an engineering and an economic perspective.'
  },
  'Energy-as-Service (PPA)': { pt: 'Energy-as-Service (PPA)', en: 'Energy-as-Service (PPA)' },
  'Energy-as-a-Service (PPA)': { pt: 'Energy-as-Service (PPA)', en: 'Energy-as-Service (PPA)' },
  'No upfront capital investment required. Pay only for the clean kilowatt-hours you consume with guaranteed availability and covered maintenance.': {
    pt: 'Sem investimento inicial de capital. Pague apenas pelos quilowatts-hora limpos consumidos, com disponibilidade garantida e manutenção incluída.',
    en: 'No upfront capital investment required. Pay only for the clean kilowatt-hours you consume with guaranteed availability and covered maintenance.'
  },

  // Benefícios / Commercial & Industrial Section
  'Commercial & Industrial Solutions': {
    pt: 'Soluções comerciais e industriais',
    en: 'Commercial & industrial solutions'
  },
  'Soluções Comerciais & Industriais': {
    pt: 'Soluções comerciais e industriais',
    en: 'Commercial & industrial solutions'
  },
  'Cut diesel generator costs & ensure continuous operation': {
    pt: 'Reduza os custos com geradores a diesel e garanta operação contínua',
    en: 'Cut diesel generator costs & ensure continuous operation'
  },
  'Reduza os custos com geradores a diesel e garanta operação contínua': {
    pt: 'Reduza os custos com geradores a diesel e garanta operação contínua',
    en: 'Cut diesel generator costs & ensure continuous operation'
  },
  'Grid instability and surging fuel expenses directly reduce business profitability in Mozambique. LECASU engineers hybrid rooftop systems synchronised with your diesel generators.': {
    pt: 'A instabilidade da rede e os custos crescentes de combustível reduzem diretamente a rentabilidade das empresas em Moçambique. A LECASU projeta sistemas híbridos de cobertura sincronizados com geradores a diesel.',
    en: 'Grid instability and surging fuel expenses directly reduce business profitability in Mozambique. LECASU engineers hybrid rooftop systems synchronised with your diesel generators.'
  },
  'Generator Fuel Displacement:': {
    pt: 'Substituição de combustível do gerador:',
    en: 'Generator fuel displacement:'
  },
  'Reduce generator run-hours and cut monthly diesel consumption by up to 60-80% during daylight operating hours.': {
    pt: 'Reduza as horas de funcionamento dos geradores e diminua o consumo mensal de diesel em até 60-80% durante o dia.',
    en: 'Reduce generator run-hours and cut monthly diesel consumption by up to 60-80% during daylight operating hours.'
  },
  'Live Telemetry & Monitoring:': {
    pt: 'Telemetria e monitorização em tempo real:',
    en: 'Live telemetry & monitoring:'
  },
  'Real-time digital supervision of production, load consumption, battery storage, and fuel savings via centralized dashboards.': {
    pt: 'Supervisão digital em tempo real da produção, consumo de cargas, armazenamento em baterias e poupança de combustível através de painéis centralizados.',
    en: 'Real-time digital supervision of production, load consumption, battery storage, and fuel savings via centralized dashboards.'
  },

  // Impacto Social Section
  'Social Impact & Remote Electrification': {
    pt: 'Impacto social e eletrificação remota',
    en: 'Social impact & remote electrification'
  },
  'Impacto Social & Eletrificação Remota': {
    pt: 'Impacto social e eletrificação remota',
    en: 'Social impact & remote electrification'
  },
  'Solar infrastructure for remote education and enterprise': {
    pt: 'Infraestrutura solar para educação remota e empreendedorismo',
    en: 'Solar infrastructure for remote education and enterprise'
  },
  'Infraestrutura solar para educação remota e empreendedorismo': {
    pt: 'Infraestrutura solar para educação remota e empreendedorismo',
    en: 'Solar infrastructure for remote education and enterprise'
  },
  'LECASU installed 11 standalone solar PV systems powering modular training cabins (INCUBOX 2) across Cabo Delgado, Nampula and Niassa. These systems provide uninterrupted power for computers, satellite connectivity, digital equipment, and lighting in remote areas, enabling youth entrepreneurship and community development without relying on the national grid.': {
    pt: 'A LECASU instalou 11 sistemas solares fotovoltaicos autónomos para alimentar cabines de formação modulares (INCUBOX 2) em Cabo Delgado, Nampula e Niassa. Estes sistemas garantem energia ininterrupta para computadores, conectividade via satélite, equipamentos digitais e iluminação em áreas remotas, capacitando o empreendedorismo jovem e o desenvolvimento comunitário sem depender da rede nacional.',
    en: 'LECASU installed 11 standalone solar PV systems powering modular training cabins (INCUBOX 2) across Cabo Delgado, Nampula and Niassa. These systems provide uninterrupted power for computers, satellite connectivity, digital equipment, and lighting in remote areas, enabling youth entrepreneurship and community development without relying on the national grid.'
  },

  // How It Works Section
  'How It Works': { pt: 'Como funcionamos', en: 'How it works' },
  'Como Funcionamos': { pt: 'Como funcionamos', en: 'How it works' },
  "From consultation to activation. Together, our customers are reshaping the region's energy footprint.": {
    pt: 'Da consulta à ativação. Juntos, os nossos clientes estão a transformar a matriz energética da região.',
    en: "From consultation to activation. Together, our customers are reshaping the region's energy footprint."
  },
  'Consultation': { pt: 'Consulta', en: 'Consultation' },
  'Expert evaluation of your energy needs and site potential.': {
    pt: 'Avaliação especializada das suas necessidades energéticas e potencial do local.',
    en: 'Expert evaluation of your energy needs and site potential.'
  },
  'Custom Design': { pt: 'Projeto personalizado', en: 'Custom design' },
  'Precision engineering blueprints tailored to your property.': {
    pt: 'Projetos de engenharia de precisão adaptados às características da sua propriedade.',
    en: 'Precision engineering blueprints tailored to your property.'
  },
  'Professional Install': { pt: 'Instalação profissional', en: 'Professional install' },
  'Rapid, clean deployment by our certified master technicians.': {
    pt: 'Execução rápida e de alta qualidade pelos nossos técnicos certificados.',
    en: 'Rapid, clean deployment by our certified master technicians.'
  },
  'Activation': { pt: 'Ativação', en: 'Activation' },
  'System testing, utility interconnection, and live monitoring.': {
    pt: 'Testes do sistema, ligação à rede e monitorização em tempo real.',
    en: 'System testing, utility interconnection, and live monitoring.'
  },

  // Porquê a LECASU Section
  'Porquê a LECASU': { pt: 'Porquê a LECASU', en: 'Why LECASU' },
  'Why LECASU': { pt: 'Porquê a LECASU', en: 'Why LECASU' },
  'Engenharia Confiável Feita Para África': {
    pt: 'Engenharia confiável feita para África',
    en: 'Reliable engineering built for Africa'
  },
  'Reliable Engineering Built for Africa': {
    pt: 'Engenharia confiável feita para África',
    en: 'Reliable engineering built for Africa'
  },
  'Combinamos capacidade técnica avançada, execução rápida e acompanhamento operacional contínuo para garantir estabilidade energética duradoura.': {
    pt: 'Combinamos capacidade técnica avançada, execução rápida e acompanhamento operacional contínuo para garantir estabilidade energética duradoura.',
    en: 'We combine advanced technical capacity, fast execution, and ongoing operational support to ensure lasting energy reliability.'
  },
  'African Expertise': { pt: 'Experiência africana', en: 'African expertise' },
  'Experiência Africana': { pt: 'Experiência africana', en: 'African expertise' },
  'Profundo conhecimento das normas elétricas de Moçambique, da rede da EDM e dos desafios climáticos locais de alta temperatura.': {
    pt: 'Profundo conhecimento das normas elétricas de Moçambique, da rede da EDM e dos desafios climáticos locais de alta temperatura.',
    en: 'Deep knowledge of Mozambican electrical standards, the EDM grid, and local climatic challenges of extreme heat.'
  },
  'Hybrid Systems Capability': { pt: 'Capacidade em sistemas híbridos', en: 'Hybrid systems capability' },
  'Capacidade em Sistemas Híbridos': { pt: 'Capacidade em sistemas híbridos', en: 'Hybrid systems capability' },
  'Integração perfeita entre energia solar fotovoltaica, bancos de baterias e geradores a diesel, reduzindo combustível em até 60-80%.': {
    pt: 'Integração perfeita entre energia solar fotovoltaica, bancos de baterias e geradores a diesel, reduzindo combustível em até 60-80%.',
    en: 'Seamless integration between solar PV, battery banks, and diesel generators, reducing fuel consumption by up to 60-80%.'
  },
  'Fast Execution': { pt: 'Execução rápida', en: 'Fast execution' },
  'Execução Rápida': { pt: 'Execução rápida', en: 'Fast execution' },
  'Aprovisionamento direto com fabricantes Tier-1, equipas de montagem certificadas e comissionamento sem atrasos.': {
    pt: 'Aprovisionamento direto com fabricantes Tier-1, equipas de montagem certificadas e comissionamento sem atrasos.',
    en: 'Direct procurement from Tier-1 manufacturers, certified installation crews, and commissioning without delays.'
  },
  'Strong Engineering Team': { pt: 'Equipa de engenharia sólida', en: 'Strong engineering team' },
  'Equipa de Engenharia Sólida': { pt: 'Equipa de engenharia sólida', en: 'Strong engineering team' },
  'Engenheiros eletrotécnicos e técnicos de campo baseados em Maputo fornecendo monitorização SCADA e manutenção preventiva contínua.': {
    pt: 'Engenheiros eletrotécnicos e técnicos de campo baseados em Maputo fornecendo monitorização SCADA e manutenção preventiva contínua.',
    en: 'Electrical engineers and field technicians based in Maputo providing SCADA monitoring and ongoing preventive maintenance.'
  },

  // Main CTA Banner
  'Power your facility with reliable energy infrastructure': {
    pt: 'Alimente a sua instalação com infraestrutura energética fiável',
    en: 'Power your facility with reliable energy infrastructure'
  },
  'Alimente a sua instalação com infraestrutura energética fiável': {
    pt: 'Alimente a sua instalação com infraestrutura energética fiável',
    en: 'Power your facility with reliable energy infrastructure'
  },

  // Blog & Insights Section
  'Selected Case Studies & Insights': {
    pt: 'Casos de estudo selecionados e artigos',
    en: 'Selected case studies & insights'
  },
  'Casos de Estudo Selecionados & Artigos': {
    pt: 'Casos de estudo selecionados e artigos',
    en: 'Selected case studies & insights'
  },
  'Engineering Insights & Projects': {
    pt: 'Conhecimento de engenharia e projetos',
    en: 'Engineering insights & projects'
  },
  'Conhecimento de Engenharia & Projetos': {
    pt: 'Conhecimento de engenharia e projetos',
    en: 'Engineering insights & projects'
  },
  'Proven deployments, hybrid strategies, and technical milestones from Mozambique.': {
    pt: 'Implementações comprovadas, estratégias híbridas e marcos técnicos em Moçambique.',
    en: 'Proven deployments, hybrid strategies, and technical milestones from Mozambique.'
  },
  'Stay informed on the latest solar engineering trends, hybrid innovations, and clean energy developments across Africa.': {
    pt: 'Mantenha-se informado sobre as últimas tendências em engenharia solar, inovações híbridas e energia limpa em África.',
    en: 'Stay informed on the latest solar engineering trends, hybrid innovations, and clean energy developments across Africa.'
  },
  'SKM Engineering Maputo: 80 kWp Grid-Tied Solar with Generator Sync': {
    pt: 'SKM Engineering Maputo: 80 kWp solar conectado à rede com sincronismo de geradores',
    en: 'SKM Engineering Maputo: 80 kWp grid-tied solar with generator sync'
  },
  'Installation of an 80 kWp C&I system at an office/warehouse in Maputo, including advanced monitoring and diesel generator synchronisation.': {
    pt: 'Instalação de sistema C&I de 80 kWp em escritório/armazém em Maputo, incluindo monitorização avançada e sincronismo com geradores a diesel.',
    en: 'Installation of an 80 kWp C&I system at an office/warehouse in Maputo, including advanced monitoring and diesel generator synchronisation.'
  },
  'INCUBOX 2 (GAPI): 11 Solar PV Cabins in Northern Mozambique': {
    pt: 'INCUBOX 2 (GAPI): 11 cabines solares fotovoltaicas no norte de Moçambique',
    en: 'INCUBOX 2 (GAPI): 11 solar PV cabins in northern Mozambique'
  },
  'INCUBOX 2 (GAPI): 11 Cabines Solares Fotovoltaicas no Norte de Moçambique': {
    pt: 'INCUBOX 2 (GAPI): 11 cabines solares fotovoltaicas no norte de Moçambique',
    en: 'INCUBOX 2 (GAPI): 11 solar PV cabins in northern Mozambique'
  },
  'Implementation of 11 off-grid solar systems in Cabo Delgado, Nampula and Niassa, empowering youth modular training centers.': {
    pt: 'Implementação de 11 sistemas solares isolados da rede pública em Cabo Delgado, Nampula e Niassa, capacitando centros modulares de formação de jovens.',
    en: 'Implementation of 11 off-grid solar systems in Cabo Delgado, Nampula and Niassa, empowering youth modular training centers.'
  },
  'Implementação de 11 sistemas solares isolados da rede pública em Cabo Delgado, Nampula e Niassa, capacitando centros modulares de formação de jovens.': {
    pt: 'Implementação de 11 sistemas solares isolados da rede pública em Cabo Delgado, Nampula e Niassa, capacitando centros modulares de formação de jovens.',
    en: 'Implementation of 11 off-grid solar systems in Cabo Delgado, Nampula and Niassa, empowering youth modular training centers.'
  },
  'Energy-as-a-Service (PPA): Solar Energy with Zero Upfront Investment': {
    pt: 'Energy-as-a-Service (PPA): energia solar sem investimento inicial',
    en: 'Energy-as-a-Service (PPA): solar energy with zero upfront investment'
  },
  'Energy-as-a-Service (PPA): Energia Solar Sem Investimento Inicial': {
    pt: 'Energy-as-a-Service (PPA): energia solar sem investimento inicial',
    en: 'Energy-as-a-Service (PPA): solar energy with zero upfront investment'
  },
  'Discover how C&I enterprises in Mozambique cut operational energy costs with zero capital expenditure (Zero Capex) and complete O&M.': {
    pt: 'Descubra como empresas comerciais e industriais em Moçambique reduzem custos operacionais com zero despesa de capital (Zero Capex) e O&M integral.',
    en: 'Discover how C&I enterprises in Mozambique cut operational energy costs with zero capital expenditure (Zero Capex) and complete O&M.'
  },
  'Descubra como empresas comerciais e industriais em Moçambique reduzem custos operacionais com zero despesa de capital (Zero Capex) e O&M integral.': {
    pt: 'Descubra como empresas comerciais e industriais em Moçambique reduzem custos operacionais com zero despesa de capital (Zero Capex) e O&M integral.',
    en: 'Discover how C&I enterprises in Mozambique cut operational energy costs with zero capital expenditure (Zero Capex) and complete O&M.'
  },

  // Quote Modal System Types
  'EPC (Engineering, Procurement & Construction)': {
    pt: 'EPC (engenharia, aprovisionamento e construção)',
    en: 'EPC (engineering, procurement & construction)'
  },
  'Hybrid Systems (Solar + Battery + Diesel)': {
    pt: 'Sistemas híbridos (solar + baterias + diesel)',
    en: 'Hybrid systems (solar + battery + diesel)'
  },
  'Energy-as-a-Service (PPA — Zero Capex)': {
    pt: 'Energia como serviço (PPA — Zero Capex)',
    en: 'Energy-as-a-Service (PPA — Zero Capex)'
  },
  'Commercial & Industrial (C&I) Rooftops': {
    pt: 'Coberturas comerciais e industriais (C&I)',
    en: 'Commercial & industrial (C&I) rooftops'
  },
  'Off-Grid & Rural Solar Micro-Grids': {
    pt: 'Microrredes solares rurais e isoladas',
    en: 'Off-grid & rural solar micro-grids'
  },
  'Operations & Maintenance (O&M)': {
    pt: 'Operações e manutenção (O&M)',
    en: 'Operations & maintenance (O&M)'
  },

  // Footer
  'LECASU delivers resilient solar and hybrid energy infrastructure engineered for African conditions. Turnkey EPC, C&I solar, microgrids, and 24/7 telemetry monitoring across Mozambique.': {
    pt: 'A LECASU fornece infraestrutura de energia solar e híbrida resiliente concebida para as condições africanas. EPC chave-na-mão, solar C&I, microrredes e monitorização telemétrica 24/7 em Moçambique.',
    en: 'LECASU delivers resilient solar and hybrid energy infrastructure engineered for African conditions. Turnkey EPC, C&I solar, microgrids, and 24/7 telemetry monitoring across Mozambique.'
  },
  'Contact Info': { pt: 'Informações de contacto', en: 'Contact info' },
  'Informações de Contacto': { pt: 'Informações de contacto', en: 'Contact info' },
  'Quick Links': { pt: 'Links rápidos', en: 'Quick links' },
  'Links Rápidos': { pt: 'Links rápidos', en: 'Quick links' },
  'Working Hours': { pt: 'Horário de funcionamento', en: 'Working hours' },
  'Horário de Funcionamento': { pt: 'Horário de funcionamento', en: 'Working hours' },
  'Mon – Fri': { pt: 'Seg – Sex', en: 'Mon – Fri' },
  'Sat – Sun': { pt: 'Sáb – Dom', en: 'Sat – Sun' },
  'Closed': { pt: 'Encerrado', en: 'Closed' },
  'Encerrado': { pt: 'Encerrado', en: 'Closed' },
  'Engineered for African energy growth. All Rights Reserved.': {
    pt: 'Desenvolvido para o crescimento energético de África. Todos os direitos reservados.',
    en: 'Engineered for African energy growth. All rights reserved.'
  },
  'Terms and Conditions': { pt: 'Termos e condições', en: 'Terms and conditions' },
  'Termos e Condições': { pt: 'Termos e condições', en: 'Terms and conditions' },
  'Privacy Policy': { pt: 'Política de privacidade', en: 'Privacy policy' },
  'Política de Privacidade': { pt: 'Política de privacidade', en: 'Privacy policy' },

  // Quote Modal
  'Fast & Free': { pt: 'Rápido e gratuito', en: 'Fast & free' },
  'Request a Project Proposal': { pt: 'Solicitar proposta de projeto', en: 'Request a project proposal' },
  'Our engineers will calculate your custom savings in less than 24 hours.': {
    pt: 'Os nossos engenheiros calcularão as suas poupanças personalizadas em menos de 24 horas.',
    en: 'Our engineers will calculate your custom savings in less than 24 hours.'
  },
  'Full Name': { pt: 'Nome completo', en: 'Full name' },
  'Nome Completo': { pt: 'Nome completo', en: 'Full name' },
  'Email Address': { pt: 'Endereço de email', en: 'Email address' },
  'Endereço de Email': { pt: 'Endereço de email', en: 'Email address' },
  'Phone Number': { pt: 'Número de telefone', en: 'Phone number' },
  'Número de Telefone': { pt: 'Número de telefone', en: 'Phone number' },
  'System Type': { pt: 'Tipo de sistema', en: 'System type' },
  'Tipo de Sistema': { pt: 'Tipo de sistema', en: 'System type' },
  'Submit Request': { pt: 'Enviar pedido', en: 'Submit request' },
  'Enviar Pedido': { pt: 'Enviar pedido', en: 'Submit request' },

  // About Page Specifics
  'Our Value': { pt: 'O nosso valor', en: 'Our value' },
  'O Nosso Valor': { pt: 'O nosso valor', en: 'Our value' },
  'Aligning technology with business strategy.': {
    pt: 'Alinhar tecnologia com estratégia de negócio.',
    en: 'Aligning technology with business strategy.'
  },
  "LECASU was founded to bridge Africa's energy deficit through robust engineering. We design systems that withstand demanding climates, grid volatility, and remote terrain, providing long-term reliability for enterprises and communities.": {
    pt: 'A LECASU foi fundada para superar o défice energético em África através de engenharia robusta. Projetamos sistemas que resistem a climas exigentes, volatilidade da rede e terrenos remotos, proporcionando confiabilidade duradoura para empresas e comunidades.',
    en: "LECASU was founded to bridge Africa's energy deficit through robust engineering. We design systems that withstand demanding climates, grid volatility, and remote terrain, providing long-term reliability for enterprises and communities."
  },
  'Become a leading energy infrastructure company in Africa, powering sustainable industrialization and community resilience.': {
    pt: 'Tornar-se uma empresa líder em infraestrutura de energia em África, impulsionando a industrialização sustentável e a resiliência comunitária.',
    en: 'Become a leading energy infrastructure company in Africa, powering sustainable industrialization and community resilience.'
  },
  'Deliver reliable and sustainable energy solutions tailored for African conditions through one accountable engineering partner.': {
    pt: 'Entregar soluções de energia confiáveis e sustentáveis adaptadas às condições africanas através de um parceiro de engenharia responsável.',
    en: 'Deliver reliable and sustainable energy solutions tailored for African conditions through one accountable engineering partner.'
  },
  'Engineering Excellence, Reliability & Performance, Innovation, and Uncompromising Commitment to Africa.': {
    pt: 'Excelência em engenharia, confiabilidade e desempenho, inovação e compromisso inabalável com África.',
    en: 'Engineering excellence, reliability & performance, innovation, and uncompromising commitment to Africa.'
  },
  'Operations in Mozambique': { pt: 'Operações em Moçambique', en: 'Operations in Mozambique' },
  'Active operations and deployed infrastructure in Maputo, Cabo Delgado, Nampula, and Niassa provinces.': {
    pt: 'Operações ativas e infraestruturas implementadas nas províncias de Maputo, Cabo Delgado, Nampula e Niassa.',
    en: 'Active operations and deployed infrastructure in Maputo, Cabo Delgado, Nampula, and Niassa provinces.'
  },
  'Engineering Rigor': { pt: 'Rigor de engenharia', en: 'Engineering rigor' },
  'Full single-line design, protective relays, live telemetry, and proactive preventative maintenance.': {
    pt: 'Projetos unifilares completos, relés de proteção, telemetria em tempo real e manutenção preventiva contínua.',
    en: 'Full single-line design, protective relays, live telemetry, and proactive preventative maintenance.'
  },
  'Completed turnkey C&I installations, off-grid systems, and hybrid micro-grids across Mozambique.': {
    pt: 'Instalações C&I chave-na-mão concluídas, sistemas off-grid e microrredes híbridas em Moçambique.',
    en: 'Completed turnkey C&I installations, off-grid systems, and hybrid micro-grids across Mozambique.'
  },
  'Dedicated engineering team specialized in solar PV, battery storage, and diesel generator synchronisation.': {
    pt: 'Equipa de engenharia dedicada e especializada em solar FV, armazenamento em baterias e sincronismo com geradores.',
    en: 'Dedicated engineering team specialized in solar PV, battery storage, and diesel generator synchronisation.'
  },
  'Specialists in C&I solar projects, microgrids and hybrid systems in Mozambique.': {
    pt: 'Especialistas em projetos solares C&I, microrredes e sistemas híbridos em Moçambique.',
    en: 'Specialists in C&I solar projects, microgrids and hybrid systems in Mozambique.'
  },
  'Especialistas em projetos solares C&I, microrredes e sistemas híbridos em Moçambique.': {
    pt: 'Especialistas em projetos solares C&I, microrredes e sistemas híbridos em Moçambique.',
    en: 'Specialists in C&I solar projects, microgrids and hybrid systems in Mozambique.'
  },
  'Fornecer soluções energéticas confiáveis, sustentáveis e eficientes, concebidas com rigor de engenharia para impulsionar o crescimento de África.': {
    pt: 'Fornecer soluções energéticas confiáveis, sustentáveis e eficientes, concebidas com rigor de engenharia para impulsionar o crescimento de África.',
    en: 'Provide reliable, sustainable, and efficient energy solutions, engineered with rigor to power Africa’s growth.'
  },
  'Tornar-se uma empresa líder em infraestrutura energética em África, sendo a parceira de referência para a transição energética sustentável.': {
    pt: 'Tornar-se uma empresa líder em infraestrutura energética em África, sendo a parceira de referência para a transição energética sustentável.',
    en: 'Become a leading energy infrastructure company in Africa, serving as the benchmark partner for sustainable energy transition.'
  },
  'Excelência em Engenharia, Confiabilidade & Desempenho, Inovação Prática e Compromisso Inabalável com o Desenvolvimento de África.': {
    pt: 'Excelência em engenharia, confiabilidade e desempenho, inovação prática e compromisso inabalável com o desenvolvimento de África.',
    en: 'Engineering excellence, reliability & performance, practical innovation, and uncompromising commitment to Africa’s development.'
  },
  'A Nossa Visão, Missão e Valores': { pt: 'A nossa visão, missão e valores', en: 'Our vision, mission & values' },
  'Missão': { pt: 'Missão', en: 'Mission' },
  'Visão': { pt: 'Visão', en: 'Vision' },
  'Valores': { pt: 'Valores', en: 'Values' },
  'Engenharia e Compromisso': { pt: 'Engenharia e compromisso', en: 'Engineering & commitment' },
  'Equipa de Engenharia LECASU': { pt: 'Equipa de engenharia LECASU', en: 'LECASU engineering team' },
  'The 4-Step Process': { pt: 'O processo em 4 passos', en: 'The 4-step process' },
  'O Processo em 4 Passos': { pt: 'O processo em 4 passos', en: 'The 4-step process' },
  'Our seamless transition to clean energy, delivering robust and certified energy infrastructure across Mozambique.': {
    pt: 'A nossa transição para energia limpa, fornecendo infraestrutura energética robusta e certificada em Moçambique.',
    en: 'Our seamless transition to clean energy, delivering robust and certified energy infrastructure across Mozambique.'
  },
  'Proven Deployments Across Mozambique': { pt: 'Implementações comprovadas em Moçambique', en: 'Proven deployments across Mozambique' },
  'Watch how our sustainable energy installations transform homes, businesses, and rural districts with dependable zero-carbon electricity.': {
    pt: 'Veja como as nossas instalações de energia transformam residências, empresas e distritos rurais com eletricidade confiável.',
    en: 'Watch how our sustainable energy installations transform homes, businesses, and rural districts with dependable zero-carbon electricity.'
  },
  'Have a specific question?': { pt: 'Tem uma pergunta específica?', en: 'Have a specific question?' },
  'Need help with something? Our engineering team is here to assist you every step of the way. Don’t hesitate to reach out.': {
    pt: 'Precisa de ajuda? A nossa equipa de engenharia está aqui para ajudar em cada etapa. Não hesite em contactar.',
    en: 'Need help with something? Our engineering team is here to assist you every step of the way. Don’t hesitate to reach out.'
  },
  'Monthly': { pt: 'Mensal', en: 'Monthly' },
  'Yearly': { pt: 'Anual', en: 'Yearly' },
  'Choose Plan': { pt: 'Escolher plano', en: 'Choose plan' },
  'Contact Sales': { pt: 'Falar com vendas', en: 'Contact sales' },

  // Service Page Specifics
  'Our Services': { pt: 'Os nossos serviços', en: 'Our services' },
  'Os Nossos Serviços': { pt: 'Os nossos serviços', en: 'Our services' },
  'Reliable Energy Infrastructure': {
    pt: 'Infraestrutura energética fiável',
    en: 'Reliable energy infrastructure'
  },
  'Infraestrutura Energética Fiável': {
    pt: 'Infraestrutura energética fiável',
    en: 'Reliable energy infrastructure'
  },
  'From first assessment to long-term operation, we deliver resilient energy infrastructure.': {
    pt: 'Desde a avaliação inicial até à operação a longo prazo, fornecemos infraestruturas energética resilientes.',
    en: 'From first assessment to long-term operation, we deliver resilient energy infrastructure.'
  },
  'EPC — Engineering, Procurement & Construction': {
    pt: 'EPC — engenharia, aprovisionamento e construção',
    en: 'EPC — engineering, procurement & construction'
  },
  'Turnkey solar delivery: engineering design, Tier-1 equipment procurement, certified construction, and grid/generator commissioning.': {
    pt: 'Fornecimento solar chave-na-mão: estudos de engenharia, aquisição de equipamentos Tier-1, construção certificada e comissionamento de ligação à rede/gerador.',
    en: 'Turnkey solar delivery: engineering design, Tier-1 equipment procurement, certified construction, and grid/generator commissioning.'
  },
  'Zero upfront capital investment. Pay only for the clean kilowatt-hours you consume with guaranteed availability and covered maintenance.': {
    pt: 'Sem investimento inicial de capital. Pague apenas pelos quilowatts-hora limpos consumidos, com disponibilidade garantida e manutenção incluída.',
    en: 'Zero upfront capital investment. Pay only for the clean kilowatt-hours you consume with guaranteed availability and covered maintenance.'
  },
  'Proactive solar panel cleaning, thermal imaging inspections, SCADA telemetry monitoring, inverter diagnostics, and regular reporting.': {
    pt: 'Limpeza proativa de painéis solares, inspeções termográficas, monitorização telemétrica SCADA, diagnósticos de inversores e relatórios regulares.',
    en: 'Proactive solar panel cleaning, thermal imaging inspections, SCADA telemetry monitoring, inverter diagnostics, and regular reporting.'
  },
  'High-yield rooftop solar arrays for factories, warehouses, logistics centers, and office headquarters across Mozambique.': {
    pt: 'Sistemas solares de alta rentabilidade em coberturas de fábricas, armazéns, centros logísticos e escritórios em Moçambique.',
    en: 'High-yield rooftop solar arrays for factories, warehouses, logistics centers, and office headquarters across Mozambique.'
  },
  'Off-Grid & Rural Electrification': {
    pt: 'Eletrificação rural e off-grid',
    en: 'Off-grid & rural electrification'
  },
  'Independent micro-grids and modular solar units (like INCUBOX 2) powering education hubs, remote clinics, and agricultural enterprises.': {
    pt: 'Microrredes autónomas e unidades solares modulares (como o INCUBOX 2) para centros de formação, clínicas remotas e agroindústrias.',
    en: 'Independent micro-grids and modular solar units (like INCUBOX 2) powering education hubs, remote clinics, and agricultural enterprises.'
  },
  'Free Site Analysis': { pt: 'Análise gratuita do local', en: 'Free site analysis' },
  'Custom 3D Engineering': { pt: 'Engenharia 3D personalizada', en: 'Custom 3D engineering' },
  'Flawless Installation': { pt: 'Instalação de rigor', en: 'Flawless installation' },
  'Grid Activation': { pt: 'Ligação à rede e ativação', en: 'Grid activation' },
  'We handle the utility company grid connection and activate.': {
    pt: 'Gerimos o processo de ligação à rede com a concessionária e ativamos o sistema.',
    en: 'We handle the utility company grid connection and activate.'
  },
  'Commercial Solar PV (SKM Engineering)': {
    pt: 'Solar fotovoltaico comercial (SKM Engineering)',
    en: 'Commercial solar PV (SKM Engineering)'
  },
  'Off-Grid Modular Systems (INCUBOX 2)': {
    pt: 'Sistemas modulares off-grid (INCUBOX 2)',
    en: 'Off-grid modular systems (INCUBOX 2)'
  },
  'Industrial Rooftop PV Installation': {
    pt: 'Instalação solar em cobertura industrial',
    en: 'Industrial rooftop PV installation'
  },

  // Contact Page Specifics
  "Let's turn your vision into reality": {
    pt: 'Vamos transformar a sua visão em realidade',
    en: "Let's turn your vision into reality"
  },
  'Let’s build something meaningful together by combining creativity, strategy, and innovation to create impactful clean energy solutions that drive growth, strengthen homes, and deliver lasting value.': {
    pt: 'Vamos construir algo com impacto combinando criatividade, estratégia e inovação para criar soluções de energia limpa que impulsionam o crescimento, fortalecem lares e geram valor duradouro.',
    en: 'Let’s build something meaningful together by combining creativity, strategy, and innovation to create impactful clean energy solutions that drive growth, strengthen homes, and deliver lasting value.'
  },
  'Our Address': { pt: 'O nosso endereço', en: 'Our address' },
  'Get In Touch': { pt: 'Entre em contacto', en: 'Get in touch' },
  'Thank You!': { pt: 'Obrigado!', en: 'Thank you!' },
  'Your inquiry has been received. Our renewable energy team will get back to you within 24 hours.': {
    pt: 'O seu pedido foi recebido com sucesso. A nossa equipa entrará em contacto consigo no prazo de 24 horas.',
    en: 'Your inquiry has been received. Our renewable energy team will get back to you within 24 hours.'
  },
  'Your Full Name *': { pt: 'O seu nome completo *', en: 'Your full name *' },
  'Enter your name': { pt: 'Introduza o seu nome', en: 'Enter your name' },
  'Email Address *': { pt: 'Endereço de email *', en: 'Email address *' },
  'Your Phone': { pt: 'O seu telefone', en: 'Your phone' },
  'Service Type': { pt: 'Tipo de serviço', en: 'Service type' },
  'Select inquiry type...': { pt: 'Selecione o tipo de pedido...', en: 'Select inquiry type...' },
  'Residential Solar Solutions': { pt: 'Soluções solares residenciais', en: 'Residential solar solutions' },
  'Commercial Solar Arrays': { pt: 'Sistemas solares comerciais', en: 'Commercial solar arrays' },
  'Battery Energy Storage': { pt: 'Armazenamento de energia em baterias', en: 'Battery energy storage' },
  'EV Charging Infrastructure': { pt: 'Infraestrutura de carregamento VE', en: 'EV charging infrastructure' },
  'Maintenance & Inspection': { pt: 'Manutenção e inspeção', en: 'Maintenance & inspection' },
  'Message': { pt: 'Mensagem', en: 'Message' },
  'Tell us about your roof, current energy consumption, or goals...': {
    pt: 'Conte-nos sobre o seu telhado, consumo atual de energia ou objetivos...',
    en: 'Tell us about your roof, current energy consumption, or goals...'
  },
  'Our Headquarters in Matola-Rio': { pt: 'A nossa sede na Matola\u2011Rio', en: 'Our headquarters in Matola\u2011Rio' },
  'Visit our headquarters and regional energy technology laboratories at Rua da Mozal, Matola-Rio, 1115 to consult directly with certified engineers and discover cutting-edge photovoltaic hardware.': {
    pt: 'Visite a nossa sede e laboratórios de tecnologia energética na Rua da Mozal, Matola\u2011Rio, 1115 para consultar diretamente os nossos engenheiros certificados e conhecer equipamentos fotovoltaicos de ponta.',
    en: 'Visit our headquarters and regional energy technology laboratories at Rua da Mozal, Matola\u2011Rio, 1115 to consult directly with certified engineers and discover cutting-edge photovoltaic hardware.'
  },

  // Packages Page Specifics
  'Pricing': { pt: 'Preços', en: 'Pricing' },
  'Pricing Plans': { pt: 'Planos e pacotes', en: 'Pricing plans' },
  'Commercial & Enterprise Solutions': { pt: 'Soluções comerciais e empresariais', en: 'Commercial & enterprise solutions' },
  'Choose the level of support you need — whether you want everything handled for you or prefer a more hands-on approach.': {
    pt: 'Escolha o nível de apoio ideal — desde soluções chave-na-mão integrais a configurações personalizadas para o seu negócio.',
    en: 'Choose the level of support you need — whether you want everything handled for you or prefer a more hands-on approach.'
  },
  'GET ESTIMATE': { pt: 'Solicitar estimativa', en: 'Get estimate' },
  'REQUEST QUOTE': { pt: 'Solicitar proposta', en: 'Request quote' },
  'CONTACT US': { pt: 'Contacte-nos', en: 'Contact us' },
  'Starter Plan': { pt: 'Plano inicial', en: 'Starter plan' },
  'Recommended Plan': { pt: 'Plano recomendado', en: 'Recommended plan' },
  'Premium Plan': { pt: 'Plano premium', en: 'Premium plan' },
  'Up to 4.5 kW System': { pt: 'Sistema até 4.5 kW', en: 'Up to 4.5 kW system' },
  'Up to 8.5 kW System': { pt: 'Sistema até 8.5 kW', en: 'Up to 8.5 kW system' },
  '12+ kW Scalable System + Battery': { pt: 'Sistema escalável 12+ kW + baterias', en: '12+ kW scalable system + battery' },
  'Flexible Monthly Financing': { pt: 'Financiamento mensal flexível', en: 'Flexible monthly financing' },
  'Most Popular Choice for Homeowners': { pt: 'Opção mais popular', en: 'Most popular choice for homeowners' },
  'Complete Energy Security Setup': { pt: 'Solução completa de segurança energética', en: 'Complete energy security setup' },
  'Billed Annually (Save 25%)': { pt: 'Faturado anualmente (poupe 25%)', en: 'Billed annually (save 25%)' },
  'Save 25%': { pt: 'Poupe 25%', en: 'Save 25%' },

  // Vision, Mission & Motto
  'Our Vision': { pt: 'A nossa visão', en: 'Our vision' },
  'Our Mission': { pt: 'A nossa missão', en: 'Our mission' },
  'Our Motto': { pt: 'O nosso lema', en: 'Our motto' },
  'A Nossa Visão': { pt: 'A nossa visão', en: 'Our vision' },
  'A Nossa Missão': { pt: 'A nossa missão', en: 'Our mission' },
  'O Nosso Lema': { pt: 'O nosso lema', en: 'Our motto' },

  // Footer & Specifics
  '. All Rights Reserved.': {
    pt: '. Todos os direitos reservados.',
    en: '. All rights reserved.'
  },
  'All Rights Reserved.': {
    pt: 'Todos os direitos reservados.',
    en: 'All rights reserved.'
  },
  'All Rights Reserved': {
    pt: 'Todos os direitos reservados.',
    en: 'All rights reserved'
  },
  'Turnkey engineering, tier-1 solar hardware, and proactive O&M. Powering businesses, industries, and rural communities across Mozambique.': {
    pt: 'Engenharia chave-na-mão, tecnologia solar Tier-1 e O&M proativo. Levando energia a empresas, indústrias e comunidades em Moçambique.',
    en: 'Turnkey engineering, tier-1 solar hardware, and proactive O&M. Powering businesses, industries, and rural communities across Mozambique.'
  },
  '. Engineered for African energy growth. All Rights Reserved.': {
    pt: '. Todos os direitos reservados.',
    en: '. All rights reserved.'
  },
  'Projects powering real places in Mozambique.': {
    pt: 'Projetos que levam energia a locais reais em Moçambique.',
    en: 'Projects powering real places in Mozambique.'
  },
  'LECASU Engineering': {
    pt: 'Engenharia LECASU',
    en: 'LECASU engineering'
  },
  'Engenharia LECASU': {
    pt: 'Engenharia LECASU',
    en: 'LECASU engineering'
  },

  // FAQ Page Specifics
  'Frequently Asked Questions': { pt: 'Perguntas frequentes', en: 'Frequently asked questions' },
  'Everything you need to know about our solar engineering, installation process, and energy solutions in Mozambique.': {
    pt: 'Tudo o que precisa de saber sobre engenharia solar, processos de instalação e soluções de energia em Moçambique.',
    en: 'Everything you need to know about our solar engineering, installation process, and energy solutions in Mozambique.'
  },
  'General Inquiries': { pt: 'Perguntas gerais', en: 'General inquiries' },
  'Technical & Installation': { pt: 'Técnica e instalação', en: 'Technical & installation' },
  'Finance & Guarantees': { pt: 'Financiamento e garantias', en: 'Finance & guarantees' },
  'Explore our featured installations across our international network, highlighting how our seamless technology delivers reliable power.': {
    pt: 'Explore as nossas instalações de referência em Moçambique, demonstrando nosso compromisso com resultados',
    en: 'Explore our featured installations across Mozambique, demonstrating our commitment to results.'
  }
};

export function t(key: string, lang: Lang): string {
  if (!key) return '';
  const trimmed = key.trim().replace(/\s+/g, ' ');
  const entry = DICTIONARY[trimmed] || DICTIONARY[key];
  if (entry) {
    return entry[lang] || key;
  }
  return key;
}
