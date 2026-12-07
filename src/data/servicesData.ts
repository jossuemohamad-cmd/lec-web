export interface ServiceItem {
  id: string;
  title: {
    pt: string;
    en: string;
  };
  division: {
    pt: string;
    en: string;
  };
  divisionCode: '01' | '02';
  divisionColor: string;
  image: string;
  shortDescription: {
    pt: [string, string];
    en: [string, string];
  };
  overview: {
    pt: string;
    en: string;
  };
  detailedScope: {
    pt: string[];
    en: string[];
  };
  technicalSpecs: {
    label: { pt: string; en: string };
    value: { pt: string; en: string };
  }[];
  standards: string[];
  applications: {
    pt: string[];
    en: string[];
  };
}

export const servicesData: Record<string, ServiceItem> = {
  'energia-solar': {
    id: 'energia-solar',
    title: {
      pt: 'Energia solar',
      en: 'Solar energy'
    },
    division: {
      pt: '01 / Soluções de Energia',
      en: '01 / Energy Solutions'
    },
    divisionCode: '01',
    divisionColor: '#FF8200',
    image: '/lecasu/svc-energia-solar-v2.jpg',
    shortDescription: {
      pt: [
        'Projectamos e instalamos sistemas solares para empresas, instituições, residências e explorações agrícolas. Avaliamos o consumo e as condições do local para definir a solução adequada.',
        ''
      ],
      en: [
        'We design and install solar systems for businesses, institutions, residences, and agricultural operations. We assess consumption and site conditions to define the right solution.',
        ''
      ]
    },
    overview: {
      pt: 'Projectamos e instalamos sistemas solares para empresas, instituições, residências e explorações agrícolas. Avaliamos o consumo e as condições do local para definir a solução adequada.',
      en: 'We design and install solar systems for businesses, institutions, residences, and agricultural operations. We assess consumption and site conditions to define the right solution.'
    },
    detailedScope: {
      pt: [
        'Levantamento topográfico, termográfico e análise de sombreamento 3D',
        'Montagem de estruturas metálicas galvanizadas a quente para cobertura e solo',
        'Instalação de inversores solares string e centrais com múltiplos MPPTs',
        'Cablagem solar CC com protecção UV e quadros de junção (String Boxes)',
        'Integração com sistemas de supervisão SCADA e telemetria digital remota'
      ],
      en: [
        'Topographic surveying, thermal analysis, and 3D irradiance/shading simulation',
        'Hot-dip galvanized mounting structures for industrial rooftops and ground arrays',
        'Installation of high-efficiency multi-MPPT string and central inverters',
        'UV-resistant DC cabling, DC disconnects, and string combiner boxes',
        'Integration with digital SCADA platforms and real-time remote telemetry'
      ]
    },
    technicalSpecs: [
      {
        label: { pt: 'Gama de Potência', en: 'Power Capacity Range' },
        value: { pt: '10 kWp a 2.5 MWp', en: '10 kWp to 2.5 MWp' }
      },
      {
        label: { pt: 'Eficiência de Módulos', en: 'Module Efficiency' },
        value: { pt: '> 21.5% Monocristalino Tier 1', en: '> 21.5% Tier 1 Monocrystalline' }
      },
      {
        label: { pt: 'Tensão de Operação', en: 'Operating Voltage' },
        value: { pt: 'Até 1000V / 1500V DC', en: 'Up to 1000V / 1500V DC' }
      },
      {
        label: { pt: 'Garantia de Desempenho', en: 'Performance Warranty' },
        value: { pt: '25 Anos de rendimento linear', en: '25-Year Linear Yield Warranty' }
      }
    ],
    standards: ['IEC 61215', 'IEC 61730', 'IEC 62446', 'REGEU (Moçambique)'],
    applications: {
      pt: ['Armazéns logísticos e fábricas', 'Instalações agrícolas e regadios', 'Edifícios corporativos e comerciais', 'Hospitais e instituições públicas'],
      en: ['Industrial manufacturing and warehouses', 'Agricultural operations and irrigation', 'Corporate facilities and commercial centers', 'Hospitals and institutional campuses']
    }
  },

  'sistemas-hibridos': {
    id: 'sistemas-hibridos',
    title: {
      pt: 'Sistemas híbridos',
      en: 'Hybrid systems'
    },
    division: {
      pt: '01 / Soluções de Energia',
      en: '01 / Energy Solutions'
    },
    divisionCode: '01',
    divisionColor: '#FF8200',
    image: '/lecasu/svc-sistemas-hibridos-v2.webp',
    shortDescription: {
      pt: [
        'Integramos energia solar, baterias, rede eléctrica e geradores num único sistema. A configuração é definida de acordo com o consumo, a disponibilidade da rede e as necessidades de alimentação de reserva.',
        ''
      ],
      en: [
        'We integrate solar energy, batteries, utility grid, and generators into a single system. Configuration is defined according to consumption, grid availability, and backup power requirements.',
        ''
      ]
    },
    overview: {
      pt: 'Integramos energia solar, baterias, rede eléctrica e geradores num único sistema. A configuração é definida de acordo com o consumo, a disponibilidade da rede e as necessidades de alimentação de reserva.',
      en: 'We integrate solar energy, batteries, utility grid, and generators into a single system. Configuration is defined according to consumption, grid availability, and backup power requirements.'
    },
    detailedScope: {
      pt: [
        'Integração de controladores Fuel Save com resposta inferior a 100 milissegundos',
        'Controlo de carga mínima do grupo gerador para prevenir queima incompleta',
        'Automação de arranques e paragens sincronizados com a curva solar',
        'Quadro de inversores bidireccionais híbridos para transição sem interrupção',
        'Telemetria do consumo de gasóleo e cálculo em tempo real de poupança'
      ],
      en: [
        'Fuel Save Controller integration with sub-100ms dynamic load balancing',
        'Generator minimum-load regulation to eliminate engine wet-stacking',
        'Synchronized auto-start/stop routines aligned with real-time solar irradiance',
        'Bidirectional hybrid inverters ensuring seamless zero-transfer transitions',
        'Diesel fuel metering and automated telemetry calculation of saved liters'
      ]
    },
    technicalSpecs: [
      {
        label: { pt: 'Poupança de Combustível', en: 'Fuel Displacement' },
        value: { pt: '60% a 80% no período diurno', en: '60% to 80% during daylight hours' }
      },
      {
        label: { pt: 'Tempo de Resposta', en: 'Controller Response Time' },
        value: { pt: '< 100 ms', en: '< 100 ms' }
      },
      {
        label: { pt: 'Carga Mínima Genset', en: 'Minimum Genset Loading' },
        value: { pt: 'Protecção parametrizada a 30%', en: 'Configurable 30% safety threshold' }
      },
      {
        label: { pt: 'Interface de Controlo', en: 'Communication Interface' },
        value: { pt: 'Modbus TCP/RTU, CAN Bus', en: 'Modbus TCP/RTU, CAN Bus' }
      }
    ],
    standards: ['IEC 62898', 'IEEE 1547', 'ISO 8528', 'IEC 61850'],
    applications: {
      pt: ['Operações fabris e industriais', 'Empreendimentos turísticos e lodges', 'Mineração e pedreiras isoladas', 'Centros de processamento agrícola'],
      en: ['Manufacturing and heavy processing plants', 'Remote hospitality and ecotourism lodges', 'Mining and quarry installations', 'Agro-processing hubs']
    }
  },

  'armazenamento': {
    id: 'armazenamento',
    title: {
      pt: 'Armazenamento de energia',
      en: 'Energy storage'
    },
    division: {
      pt: '01 / Soluções de Energia',
      en: '01 / Energy Solutions'
    },
    divisionCode: '01',
    divisionColor: '#FF8200',
    image: '/lecasu/svc-armazenamento-v2.jpg',
    shortDescription: {
      pt: [
        'Fornecemos e instalamos baterias para armazenar energia e alimentar equipamentos durante falhas da rede. A capacidade é dimensionada em função das cargas e do tempo de autonomia pretendido.',
        ''
      ],
      en: [
        'We supply and install batteries to store energy and power equipment during grid outages. Capacity is sized according to loads and required autonomy time.',
        ''
      ]
    },
    overview: {
      pt: 'Fornecemos e instalamos baterias para armazenar energia e alimentar equipamentos durante falhas da rede. A capacidade é dimensionada em função das cargas e do tempo de autonomia pretendido.',
      en: 'We supply and install batteries to store energy and power equipment during grid outages. Capacity is sized according to loads and required autonomy time.'
    },
    detailedScope: {
      pt: [
        'Dimensionamento de racks modulares de baterias LiFePO4 (Fosfato de Ferro-Lítio)',
        'Sistemas de gestão de baterias (BMS) com balanceamento activo de células',
        'Controlo de temperatura e climatização dedicada para conservação de vida útil',
        'Inversores bidireccionais de armazenamento com sincronismo de rede',
        'Protecções CC ultrarrápidas com desfasamento de isolamento'
      ],
      en: [
        'Modular high-voltage LiFePO4 rack engineering and DC distribution',
        'Battery Management Systems (BMS) with active multi-point cell balancing',
        'Dedicated thermal enclosure control for extended lifecycle preservation',
        'Grid-forming bidirectional storage inverters with micro-second transfer',
        'High-speed DC circuit breakers and ground-fault isolation protection'
      ]
    },
    technicalSpecs: [
      {
        label: { pt: 'Química da Bateria', en: 'Cell Chemistry' },
        value: { pt: 'Lítio Ferro-Fosfato (LiFePO4)', en: 'Lithium Iron Phosphate (LiFePO4)' }
      },
      {
        label: { pt: 'Profundidade de Descarga (DOD)', en: 'Depth of Discharge (DoD)' },
        value: { pt: 'Até 90% contínuos', en: 'Up to 90% continuous' }
      },
      {
        label: { pt: 'Ciclos de Vida', en: 'Cycle Life' },
        value: { pt: '6.000+ ciclos a 80% EOL', en: '6,000+ cycles to 80% EOL' }
      },
      {
        label: { pt: 'Capacidade do Sistema', en: 'System Storage Range' },
        value: { pt: '20 kWh a 1.2 MWh', en: '20 kWh to 1.2 MWh' }
      }
    ],
    standards: ['IEC 62619', 'UL 1973', 'IEC 62933', 'UN 38.3'],
    applications: {
      pt: ['Clínicas médicas e hospitais', 'Bancos e centros de dados', 'Estações de bombagem contínua', 'Residências institucionais e complexos'],
      en: ['Medical centers and surgical clinics', 'Financial institutions and data facilities', 'Continuous municipal pumping stations', 'Institutional complexes']
    }
  },

  'mini-redes': {
    id: 'mini-redes',
    title: {
      pt: 'Mini-redes eléctricas',
      en: 'Electrical mini-grids'
    },
    division: {
      pt: '01 / Soluções de Energia',
      en: '01 / Energy Solutions'
    },
    divisionCode: '01',
    divisionColor: '#FF8200',
    image: '/lecasu/photo-mini-redes.jpg',
    shortDescription: {
      pt: [
        'Desenvolvemos projectos de produção e distribuição local de energia para comunidades e instalações em zonas remotas. As soluções podem incluir energia solar, baterias, geradores e sistemas de contagem.',
        ''
      ],
      en: [
        'We develop local power generation and distribution projects for communities and facilities in remote areas. Solutions can include solar energy, batteries, generators, and metering systems.',
        ''
      ]
    },
    overview: {
      pt: 'Desenvolvemos projectos de produção e distribuição local de energia para comunidades e instalações em zonas remotas. As soluções podem incluir energia solar, baterias, geradores e sistemas de contagem.',
      en: 'We develop local power generation and distribution projects for communities and facilities in remote areas. Solutions can include solar energy, batteries, generators, and metering systems.'
    },
    detailedScope: {
      pt: [
        'Engenharia civil e montagem de postes de média e baixa tensão',
        'Lançamento de cabos aéreos torçados (ABC) e condutores nus de alumínio',
        'Montagem de postos de transformação aéreos (PTA) ou em cabine',
        'Sistemas de medição pré-paga inteligente com corte e religação remota',
        'Protecção de linha contra descargas atmosféricas e sobreintensidades'
      ],
      en: [
        'Civil works and erection of medium- and low-voltage concrete/steel utility poles',
        'Stringing of Aerial Bundled Cables (ABC) and bare aluminium conductors',
        'Pole-mounted and compact kiosk distribution transformer substations',
        'Smart prepaid metering infrastructure with automated remote disconnect/reconnect',
        'Surge arrester protection, line reclosers, and fault isolation coordination'
      ]
    },
    technicalSpecs: [
      {
        label: { pt: 'Tensão de Distribuição', en: 'Distribution Voltage' },
        value: { pt: '11 kV / 33 kV MT | 400V / 230V BT', en: '11 kV / 33 kV MV | 400V / 230V LV' }
      },
      {
        label: { pt: 'Topologia de Rede', en: 'Network Architecture' },
        value: { pt: 'Radial ou em anel aberto', en: 'Radial or open-loop topology' }
      },
      {
        label: { pt: 'Autonomia Fora de Rede', en: 'Off-Grid Autonomy' },
        value: { pt: '100% autónomo com BESS e solar', en: '100% off-grid autonomy with BESS + PV' }
      },
      {
        label: { pt: 'Sistemas de Medição', en: 'Metering Standard' },
        value: { pt: 'STS Pré-pago bidireccional', en: 'STS Prepaid bidirectional metering' }
      }
    ],
    standards: ['IEC 60076', 'IEC 61439', 'EDM (Normas de Distribuição)', 'IEEE 1547.4'],
    applications: {
      pt: ['Vilas e comunidades rurais', 'Explorações agropecuárias extensivas', 'Campos de exploração mineira', 'Projetos de impacto social e cooperação'],
      en: ['Rural townships and communities', 'Extensive commercial farming estates', 'Mining exploration and operation camps', 'Development and humanitarian programs']
    }
  },

  'eficiencia-energetica': {
    id: 'eficiencia-energetica',
    title: {
      pt: 'Eficiência energética',
      en: 'Energy efficiency'
    },
    division: {
      pt: '01 / Soluções de Energia',
      en: '01 / Energy Solutions'
    },
    divisionCode: '01',
    divisionColor: '#FF8200',
    image: '/lecasu/svc-eficiencia-energetica-v2.jpg',
    shortDescription: {
      pt: [
        'Analisamos o consumo e o funcionamento das instalações eléctricas para identificar oportunidades de melhoria. Realizamos medições e apresentamos recomendações para reduzir desperdícios e melhorar a utilização da energia.',
        ''
      ],
      en: [
        'We analyze consumption and operation of electrical installations to identify improvement opportunities. We perform measurements and present recommendations to reduce waste and improve energy use.',
        ''
      ]
    },
    overview: {
      pt: 'Analisamos o consumo e o funcionamento das instalações eléctricas para identificar oportunidades de melhoria. Realizamos medições e apresentamos recomendações para reduzir desperdícios e melhorar a utilização da energia.',
      en: 'We analyze consumption and operation of electrical installations to identify improvement opportunities. We perform measurements and present recommendations to reduce waste and improve energy use.'
    },
    detailedScope: {
      pt: [
        'Instalação de analisadores de redes de precisão classe A para medição de carga',
        'Compensação de energia reactiva através de baterias automáticas de condensadores',
        'Filtragem activa e passiva de distorção harmónica total (THD)',
        'Análise termográfica de quadros eléctricos para deteção de pontos quentes',
        'Dashboards digitais de monitorização contínua com alertas de desvio'
      ],
      en: [
        'Deployment of Class A certified power quality analyzers for continuous logging',
        'Reactive power compensation using microprocessor-controlled capacitor banks',
        'Active and passive harmonic filtering to suppress voltage and current THD',
        'Infrared thermographic inspections of switchgear to detect high-resistance hotspots',
        'Digital continuous monitoring dashboards with automated deviation alerts'
      ]
    },
    technicalSpecs: [
      {
        label: { pt: 'Factor de Potência Alvo', en: 'Target Power Factor' },
        value: { pt: 'cos φ ≥ 0.95 a 0.98 (Sem penalização)', en: 'cos φ ≥ 0.95 to 0.98 (Penalty-free)' }
      },
      {
        label: { pt: 'Redução de Perdas Térmicas', en: 'Thermal Loss Reduction' },
        value: { pt: '10% a 25% nos alimentadores', en: '10% to 25% on main feeders' }
      },
      {
        label: { pt: 'Qualidade de Energia', en: 'Power Quality Compliance' },
        value: { pt: 'THD Tensão < 5% | THD Corrente < 8%', en: 'Voltage THD < 5% | Current THD < 8%' }
      },
      {
        label: { pt: 'Norma de Auditoria', en: 'Audit Standard' },
        value: { pt: 'ISO 50001 / IEC 61000-4-30', en: 'ISO 50001 / IEC 61000-4-30' }
      }
    ],
    standards: ['ISO 50001', 'IEC 61000-4-30', 'IEC 61921', 'REGEU'],
    applications: {
      pt: ['Fábricas com grandes cargas motrizes', 'Moinhos e unidades de moagem', 'Centros comerciais e supermercados', 'Edifícios governamentais e escritórios'],
      en: ['Manufacturing plants with heavy motor loads', 'Mills and heavy crushing facilities', 'Shopping centers and cold-chain supermarkets', 'Corporate towers and government offices']
    }
  },

  'engenharia-electrica': {
    id: 'engenharia-electrica',
    title: {
      pt: 'Engenharia eléctrica',
      en: 'Electrical engineering'
    },
    division: {
      pt: '02 / Engineering Solutions',
      en: '02 / Engineering Solutions'
    },
    divisionCode: '02',
    divisionColor: '#0F294A',
    image: '/lecasu/svc-engenharia-electrica-v2.jpg',
    shortDescription: {
      pt: [
        'Elaboramos projectos de instalações eléctricas de baixa e média tensão. O serviço inclui dimensionamento, desenhos técnicos, especificações e acompanhamento da execução, conforme o âmbito contratado.',
        ''
      ],
      en: [
        'We prepare low- and medium-voltage electrical installation projects. The service includes sizing, technical drawings, specifications, and execution supervision according to the contracted scope.',
        ''
      ]
    },
    overview: {
      pt: 'Elaboramos projectos de instalações eléctricas de baixa e média tensão. O serviço inclui dimensionamento, desenhos técnicos, especificações e acompanhamento da execução, conforme o âmbito contratado.',
      en: 'We prepare low- and medium-voltage electrical installation projects. The service includes sizing, technical drawings, specifications, and execution supervision according to the contracted scope.'
    },
    detailedScope: {
      pt: [
        'Projectos executivos de alimentação em Média Tensão (MT) e Baixa Tensão (BT)',
        'Dimensionamento e instalação de Postos de Transformação (PT) até 2500 kVA',
        'Estudos de coordenação de protecções e correntes de curto-circuito (Icu / Ics)',
        'Ensaios de isolamento, rigidez dieléctrica e resistência de contacto de disjuntores',
        'Projecto e execução de malhas de terra de protecção e terra de serviço'
      ],
      en: [
        'Executive engineering design for Medium Voltage (MV) and Low Voltage (LV) distribution',
        'Installation and commissioning of distribution transformer substations up to 2500 kVA',
        'Protection coordination, arc flash calculations, and fault current studies (Icu/Ics)',
        'Insulation resistance, dielectric withstand, and circuit breaker contact resistance testing',
        'Earth grounding grid calculation, deep well driving, and mesh commissioning'
      ]
    },
    technicalSpecs: [
      {
        label: { pt: 'Classes de Tensão MT', en: 'MV Voltage Classes' },
        value: { pt: '6.6 kV, 11 kV, 22 kV, 33 kV', en: '6.6 kV, 11 kV, 22 kV, 33 kV' }
      },
      {
        label: { pt: 'Tensão de Baixa Tensão', en: 'Low Voltage Rating' },
        value: { pt: '400 V Trifásico / 230 V Monofásico', en: '400 V Three-phase / 230 V Single-phase' }
      },
      {
        label: { pt: 'Capacidade de Interrupção', en: 'Short-Circuit Capacity' },
        value: { pt: 'Até 65 kA em barramento principal', en: 'Up to 65 kA on main busbar' }
      },
      {
        label: { pt: 'Resistência de Terra', en: 'Earth Ground Resistance' },
        value: { pt: 'R ≤ 1 Ω para postos técnicos e PT', en: 'R ≤ 1 Ω for technical rooms & PT' }
      }
    ],
    standards: ['IEC 60364', 'IEC 61936', 'IEC 60076', 'REGEU (Moçambique)'],
    applications: {
      pt: ['Complexos industriais e petroquímicos', 'Infraestruturas portuárias e ferroviárias', 'Empreendimentos imobiliários e residenciais', 'Edifícios de grande porte e sedes corporativas'],
      en: ['Industrial manufacturing and petrochemical sites', 'Port terminals and railway depots', 'Real estate developments and residential parks', 'Commercial headquarters and civic buildings']
    }
  },

  'instalacoes-especiais': {
    id: 'instalacoes-especiais',
    title: {
      pt: 'Quadros eléctricos e distribuição de energia',
      en: 'Electrical switchboards and power distribution'
    },
    division: {
      pt: '02 / Engineering Solutions',
      en: '02 / Engineering Solutions'
    },
    divisionCode: '02',
    divisionColor: '#0F294A',
    image: '/lecasu/svc-instalacoes-especiais-v2.jpg',
    shortDescription: {
      pt: [
        'Dimensionamos, fornecemos e instalamos quadros eléctricos para distribuição, protecção e comando. Também realizamos alterações e melhorias em instalações existentes.',
        ''
      ],
      en: [
        'We size, supply, and install electrical switchboards for distribution, protection, and control. We also carry out modifications and upgrades on existing installations.',
        ''
      ]
    },
    overview: {
      pt: 'Dimensionamos, fornecemos e instalamos quadros eléctricos para distribuição, protecção e comando. Também realizamos alterações e melhorias em instalações existentes.',
      en: 'We size, supply, and install electrical switchboards for distribution, protection, and control. We also carry out modifications and upgrades on existing installations.'
    },
    detailedScope: {
      pt: [
        'Montagem de QGBT com formas de separação interna Form 2b até Form 4b',
        'Centros de Controlo de Motores (MCC) com arrancadores suaves e variadores (VFD)',
        'Encaminhamento de cabos de potência em esteiras de aço galvanizado perfurado',
        'Sistemas de proteção contra sobretensões transitórias (DPS coordenados)',
        'Ensaios de elevação de temperatura e certificação de barramentos segundo IEC 61439'
      ],
      en: [
        'Assembly of main distribution boards with internal Form separation from 2b to 4b',
        'Motor Control Centers (MCC) incorporating soft-starters and variable frequency drives (VFD)',
        'Power cable routing using hot-dip galvanized perforated metallic cable ladders',
        'Coordinated transient surge protection installations (Type 1 and Type 2 SPDs)',
        'Temperature-rise verification and copper busbar torque certification to IEC 61439'
      ]
    },
    technicalSpecs: [
      {
        label: { pt: 'Corrente Nominal dos Quadros', en: 'Rated Current' },
        value: { pt: '100A até 4000A', en: '100A up to 4000A' }
      },
      {
        label: { pt: 'Índice de Proteção', en: 'Ingress Protection' },
        value: { pt: 'IP41 (Interior) a IP65 (Exterior/Área fabril)', en: 'IP41 (Indoor) to IP65 (Industrial/Outdoor)' }
      },
      {
        label: { pt: 'Forma de Separação', en: 'Internal Separation Form' },
        value: { pt: 'Form 2b / Form 3b / Form 4b', en: 'Form 2b / Form 3b / Form 4b' }
      },
      {
        label: { pt: 'Norma de Fabrico', en: 'Switchgear Standard' },
        value: { pt: 'IEC 61439-1 e IEC 61439-2', en: 'IEC 61439-1 and IEC 61439-2' }
      }
    ],
    standards: ['IEC 61439-1/2', 'IEC 61643-11', 'IEC 60529', 'REGEU'],
    applications: {
      pt: ['Salas elétricas de fábricas', 'Estações de tratamento e bombagem de água', 'Edifícios de grande porte', 'Centrais de frio e logística'],
      en: ['Industrial plant electrical rooms', 'Water treatment and pumping plants', 'High-occupancy commercial complexes', 'Cold-storage and logistics terminals']
    }
  },

  'automacao-controlo': {
    id: 'automacao-controlo',
    title: {
      pt: 'Automação e controlo',
      en: 'Automation and control'
    },
    division: {
      pt: '02 / Engineering Solutions',
      en: '02 / Engineering Solutions'
    },
    divisionCode: '02',
    divisionColor: '#0F294A',
    image: '/lecasu/svc-automacao-controlo-v2.webp',
    shortDescription: {
      pt: [
        'Implementamos sistemas para automatizar equipamentos e acompanhar o seu funcionamento.',
        ''
      ],
      en: [
        'We implement systems to automate equipment and monitor their operation.',
        ''
      ]
    },
    overview: {
      pt: 'Implementamos sistemas para automatizar equipamentos e acompanhar o seu funcionamento.',
      en: 'We implement systems to automate equipment and monitor their operation.'
    },
    detailedScope: {
      pt: [
        'Arquitetura de controlo e automação com PLCs industriais (Schneider, Siemens, ABB)',
        'Desenvolvimento de software de controlo em linguagens Ladder, FBD e Texto Estruturado',
        'Montagem de ecrãs tácteis HMI nas portas de armários para operação local simplificada',
        'Integração de sensores analógicos de pressão, temperatura, caudal e nível',
        'Sistemas SCADA locais ou em nuvem com registo histórico de variáveis operacionais'
      ],
      en: [
        'Control system architecture using industrial PLCs (Schneider Electric, Siemens, ABB)',
        'PLC control software engineering using Ladder Logic, FBD, and Structured Text',
        'Door-mounted industrial touchscreen HMI engineering for local operator control',
        'Integration of analog process instrumentation (pressure, flow, temperature, level)',
        'On-premise and cloud SCADA supervisory platforms with trend logging and reporting'
      ]
    },
    technicalSpecs: [
      {
        label: { pt: 'Protocolos de Comunicação', en: 'Communication Protocols' },
        value: { pt: 'Modbus TCP/RTU, Profinet, Ethernet/IP', en: 'Modbus TCP/RTU, Profinet, Ethernet/IP' }
      },
      {
        label: { pt: 'Tempo de Ciclo do PLC', en: 'PLC Cycle Scan Time' },
        value: { pt: '< 10 ms', en: '< 10 ms' }
      },
      {
        label: { pt: 'Sinais de Instrumentação', en: 'Instrument Loop Signals' },
        value: { pt: '4-20 mA analógico, 0-10V, PT100', en: '4-20 mA current loop, 0-10V, RTD PT100' }
      },
      {
        label: { pt: 'Acesso e Controlo', en: 'Supervisory Access' },
        value: { pt: 'Local (HMI) e Remoto via Web/VPN segura', en: 'Local HMI and secure Web/VPN remote gateway' }
      }
    ],
    standards: ['IEC 61131-3', 'IEC 62443', 'ISA-101', 'IEC 61508'],
    applications: {
      pt: ['Sistemas de bombagem e irrigação agrícola', 'Linhas de engarrafamento e embalamento', 'Monitorização de reservatórios de combustíveis', 'Gestão técnica centralizada de edifícios (BMS)'],
      en: ['Agricultural pumping and irrigation stations', 'Automated bottling and packaging lines', 'Bulk fuel tank telemetry and storage depots', 'Centralized Building Management Systems (BMS)']
    }
  },

  'infraestruturas-criticas': {
    id: 'infraestruturas-criticas',
    title: {
      pt: 'Alimentação de reserva',
      en: 'Backup power'
    },
    division: {
      pt: '02 / Engineering Solutions',
      en: '02 / Engineering Solutions'
    },
    divisionCode: '02',
    divisionColor: '#0F294A',
    image: '/lecasu/svc-infraestruturas-criticas-v2.jpg',
    shortDescription: {
      pt: [
        'Projectamos e instalamos soluções de alimentação de reserva para equipamentos e instalações que necessitam de maior continuidade de serviço. Integramos geradores, baterias, UPS e sistemas de transferência de fontes.',
        ''
      ],
      en: [
        'We design and install backup power solutions for equipment and facilities that require higher service continuity. We integrate generators, batteries, UPS, and source transfer systems.',
        ''
      ]
    },
    overview: {
      pt: 'Projectamos e instalamos soluções de alimentação de reserva para equipamentos e instalações que necessitam de maior continuidade de serviço. Integramos geradores, baterias, UPS e sistemas de transferência de fontes.',
      en: 'We design and install backup power solutions for equipment and facilities that require higher service continuity. We integrate generators, batteries, UPS, and source transfer systems.'
    },
    detailedScope: {
      pt: [
        'Dimensionamento e instalação de quadros de comutação automática de fontes (ATS)',
        'Sistemas de UPS online de dupla conversão trifásicos com bypass estático automático',
        'Bancos de baterias de alta descarga (VRLA / Lítio) para autonomia de emergência',
        'Transformadores de isolamento galvânico para supressão de ruído e harmónicos de neutro',
        'Sistemas de monitorização remota de parâmetros de energia crítica e alarmes 24/7'
      ],
      en: [
        'Engineering and installation of high-speed Automatic Transfer Switches (ATS)',
        'Three-phase online double-conversion UPS systems with static and maintenance bypass',
        'High-rate discharge battery banks (VRLA / LiFePO4) for emergency hold-up times',
        'Galvanic isolation transformers to eliminate common-mode noise and neutral harmonics',
        '24/7 centralized monitoring gateways with automated event escalation'
      ]
    },
    technicalSpecs: [
      {
        label: { pt: 'Disponibilidade do Sistema', en: 'Power Availability' },
        value: { pt: '99.999% (Cinco noves)', en: '99.999% (Five Nines availability)' }
      },
      {
        label: { pt: 'Tempo de Transferência ATS', en: 'ATS Switching Speed' },
        value: { pt: '< 16 ms (Comutador estático < 4 ms)', en: '< 16 ms (Static transfer < 4 ms)' }
      },
      {
        label: { pt: 'Topologia do UPS', en: 'UPS Architecture' },
        value: { pt: 'Online Dupla Conversão VFI-SS-111', en: 'Online Double Conversion VFI-SS-111' }
      },
      {
        label: { pt: 'Redundância Operacional', en: 'Redundancy Levels' },
        value: { pt: 'N+1, 2N ou 2(N+1)', en: 'N+1, 2N, or 2(N+1) configurations' }
      }
    ],
    standards: ['IEC 62040-3', 'IEEE 446', 'Uptime Institute Tier Standards', 'REGEU'],
    applications: {
      pt: ['Blocos operatórios e hospitais', 'Centros de controlo de tráfego e portagens', 'Repetidoras e torres de telecomunicação', 'Instalações bancárias e cofres fortes'],
      en: ['Hospital surgical theaters and intensive care', 'Traffic management and tolling facilities', 'Cellular towers and telecom repeaters', 'Banking data processing and vault systems']
    }
  },

  'data-centers': {
    id: 'data-centers',
    title: {
      pt: 'Centros de dados e salas de servidores',
      en: 'Data centers and server rooms'
    },
    division: {
      pt: '02 / Engineering Solutions',
      en: '02 / Engineering Solutions'
    },
    divisionCode: '02',
    divisionColor: '#0F294A',
    image: '/lecasu/svc-data-centers-v2.jpg',
    shortDescription: {
      pt: [
        'Desenvolvemos infra-estruturas de apoio a salas de servidores e centros de dados. O âmbito pode incluir alimentação eléctrica, energia de reserva, climatização, cablagem e monitorização das condições da sala.',
        ''
      ],
      en: [
        'We develop support infrastructure for server rooms and data centers. Scope may include electrical power, backup power, cooling, cabling, and room condition monitoring.',
        ''
      ]
    },
    overview: {
      pt: 'Desenvolvemos infra-estruturas de apoio a salas de servidores e centros de dados. O âmbito pode incluir alimentação eléctrica, energia de reserva, climatização, cablagem e monitorização das condições da sala.',
      en: 'We develop support infrastructure for server rooms and data centers. Scope may include electrical power, backup power, cooling, cabling, and room condition monitoring.'
    },
    detailedScope: {
      pt: [
        'Montagem de bastidores para servidores 42U com portas perfuradas a 80%',
        'Alimentação elétrica dual A+B através de réguas PDU inteligentes monitorizadas',
        'Climatização de precisão In-Row ou perimetral (CRAC) com controlo de humidade',
        'Cablagem estruturada em fibra ótica OM4/OM5 e cobre Cat6A/Cat7 devidamente ensaiada',
        'Sistema de deteção precoce de fumo por aspiração (VESDA) e extinção limpa FM200/Novec'
      ],
      en: [
        'Installation of 42U enterprise server cabinets with 80% perforation ventilation doors',
        'Dual A+B power distribution through rack-level intelligent metered/switched PDUs',
        'In-Row and perimeter precision cooling (CRAC) with active psychrometric humidity control',
        'Structured fiber optic (OM4/OM5) and copper (Cat6A/Cat7) plant with OTDR/Fluke certification',
        'Aspirating smoke detection (VESDA) combined with clean agent fire suppression (FM200/Novec)'
      ]
    },
    technicalSpecs: [
      {
        label: { pt: 'Padrão de Fiabilidade', en: 'Facility Reliability Standard' },
        value: { pt: 'Compatível com Tier II / Tier III', en: 'Conforming to Tier II / Tier III standards' }
      },
      {
        label: { pt: 'Eficiência de Arrefecimento (PUE)', en: 'Target PUE Efficiency' },
        value: { pt: 'PUE ≤ 1.35', en: 'PUE ≤ 1.35' }
      },
      {
        label: { pt: 'Densidade de Carga por Rack', en: 'Power Density per Rack' },
        value: { pt: '3 kW a 15 kW por rack', en: '3 kW to 15 kW per rack' }
      },
      {
        label: { pt: 'Certificação de Cablagem', en: 'Cabling Certification' },
        value: { pt: 'Certificação Fluke Networks 10 Gbps', en: 'Fluke Networks 10 Gbps Tier 1/2 Certified' }
      }
    ],
    standards: ['TIA-942', 'ISO/IEC 22237', 'EN 50600', 'ASHRAE TC 9.9'],
    applications: {
      pt: ['Salas de servidores corporativas', 'Instituições bancárias e seguradoras', 'Provedores de serviços de internet (ISP)', 'Centrais de telecomunicações e nós de rede'],
      en: ['Enterprise on-premise server rooms', 'Financial institutions and insurance headquarters', 'Internet Service Providers (ISPs)', 'Telecom exchange hubs and edge computing nodes']
    }
  },

  'manutencao-assistencia': {
    id: 'manutencao-assistencia',
    title: {
      pt: 'Manutenção e assistência técnica',
      en: 'Maintenance and technical support'
    },
    division: {
      pt: '02 / Soluções de Engenharia',
      en: '02 / Engineering Solutions'
    },
    divisionCode: '02',
    divisionColor: '#0F294A',
    image: '/lecasu/svc-engenharia-electrica-v2.jpg',
    shortDescription: {
      pt: [
        'Realizamos manutenção preventiva, diagnóstico e reparação de sistemas solares e instalações eléctricas. Também verificamos equipamentos, protecções e parâmetros de funcionamento.',
        ''
      ],
      en: [
        'We perform preventive maintenance, diagnostics, and repair of solar systems and electrical installations. We also inspect equipment, protections, and operating parameters.',
        ''
      ]
    },
    overview: {
      pt: 'Realizamos manutenção preventiva, diagnóstico e reparação de sistemas solares e instalações eléctricas. Também verificamos equipamentos, protecções e parâmetros de funcionamento.',
      en: 'We perform preventive maintenance, diagnostics, and repair of solar systems and electrical installations. We also inspect equipment, protections, and operating parameters.'
    },
    detailedScope: {
      pt: [
        'Manutenção preventiva programada de centrais solares e quadros eléctricos',
        'Diagnóstico de falhas em inversores, baterias, quadros e circuitos eléctricos',
        'Reparação e substituição de componentes eléctricos e de protecção',
        'Verificação de equipamentos, apertos, protecções e parâmetros de funcionamento'
      ],
      en: [
        'Scheduled preventive maintenance of solar systems and electrical switchboards',
        'Fault diagnostics on inverters, batteries, switchboards, and electrical circuits',
        'Repair and replacement of electrical and protection components',
        'Inspection of equipment, terminations, protections, and operating parameters'
      ]
    },
    technicalSpecs: [
      {
        label: { pt: 'Âmbito de Intervenção', en: 'Service Scope' },
        value: { pt: 'Sistemas solares e instalações eléctricas', en: 'Solar systems and electrical installations' }
      },
      {
        label: { pt: 'Tipo de Serviço', en: 'Service Type' },
        value: { pt: 'Preventiva, diagnóstico e reparação', en: 'Preventive, diagnostics, and repair' }
      }
    ],
    standards: ['IEC 60364', 'IEC 62446', 'REGEU (Moçambique)'],
    applications: {
      pt: ['Centrais solares fotovoltaicas', 'Instalações comerciais e industriais', 'Edifícios institucionais', 'Instalações residenciais'],
      en: ['Solar photovoltaic systems', 'Commercial and industrial facilities', 'Institutional buildings', 'Residential installations']
    }
  }
};
