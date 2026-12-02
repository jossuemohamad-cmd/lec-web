# AGENTS.md — DIRETIVAS OPERACIONAIS E REGRAS DE CONDUTA PARA AGENTES IA
**Website Oficial LECASU LDA** | *Documento Normativo e Vinculativo*

---

## 1. REGRA DE OURO E PRINCÍPIO FUNDAMENTAL (INVIOLÁVEL)

> ### ⚠️ POLÍTICA DE TOLERÂNCIA ZERO PARA CONTEÚDO INVENTADO E SECÇÕES NÃO SOLICITADAS
> **O AGENTE NUNCA DEVE CRIAR, INVENTAR, SIMULAR OU HALLUCINAR CONTEÚDO, MÉTRICAS, CLIENTES, NOMES DE PROJETOS, OU ADICIONAR SECÇÕES E BANNERS NÃO SOLICITADOS.**
>
> 1. **Proibição de Adicionar Secções sem Ordem Expressa**: NUNCA adicionar secções extras, banners de CTA, blocos de "Gabinete Técnico", "Portfólio em Operação", caixas promocionais ou blocos decorativos que não tenham sido expressamente pedidos pelo utilizador. Se o utilizador pediu para exibir serviços ou organizar uma grelha, o agente deve limitar-se ESTRITAMENTE a isso.
> 2. **Intervenções Cirúrgicas e Zero Quebras**: Qualquer correcção ou modificação deve ser absolutamente cirúrgica. Nunca alterar nem reestruturar componentes que já estejam funcionais, validados e aprovados pelo cliente.
> 3. **Zero Duplicações de Informações e Botões**: Proibido duplicar textos, botões de ação ou links na mesma página ou no mesmo bloco. Evitar redundâncias (como colocar uma pílula/badge repetindo o próprio título logo acima dele) que sobrecarreguem e cansem visualmente o visitante.
> 4. **Proibição Absoluta de Pills e Badges Redundantes**: NUNCA colocar cápsulas/pills/badges superiores como "01 / ENERGY SOLUTIONS", "02 / ENGINEERING SOLUTIONS", "ÁREA DE ACTUAÇÃO" ou "ÁREA EM DESTAQUE" em headers, títulos de secção ou dentro dos cards. Títulos devem ser directos e limpos.
> 5. **Conteúdo Oficial Apenas**: Só são permitidos textos, métricas, fotografias e dados que provenham do material oficial já verificado da LECASU (`src/data/projectsData.ts`, `src/i18n/translations.ts`, e páginas oficiais) ou que sejam fornecidos expressamente pelo utilizador.
> 6. **Sem Texto Provisório "Criativo"**: Se uma secção nova for solicitada sem o fornecimento do texto final, o agente deve **solicitar o conteúdo oficial ao utilizador** ou usar estritamente a estrutura sem inventar factos ou resultados fictícios.

---

## 2. GUIA DO DESIGN SYSTEM OFICIAL

### 2.1 Paleta Cromática Institucional

| Código da Área | Nome da Paleta | Cores Oficiais (Hex) | Aplicação e Regras |
| :--- | :--- | :--- | :--- |
| **01** | **Corporate / Institucional** | `#101010`, `#252525`, `#E9E9E9`, `#FFFFFF` | Cabeçalho, fundos neutros, tipografia principal, cartões estruturais. |
| **02** | **Energy Solutions** | `#FF8200`, `#FFAA42`, `#151515`, `#FFFFFF` | Áreas solares, híbridas, armazenamento e micro-redes. O `#FF8200` é o laranja oficial da marca. |
| **03** | **Engineering Solutions** | `#101216`, `#222831`, `#2878D4`, `#E9EDF2` | Engenharia eléctrica, automação, alimentação crítica. O `#2878D4` é apenas acento tecnológico; **nunca substitui o laranja da marca**. |
| **04** | **Contactos** | `#101010`, `#252525`, `#FFFFFF`, `#FF8200` | Formulários, cartões de contacto e rodapé. |

### 2.2 Tipografia e Hierarquia
- **Fonte Principal**: `Instrument Sans` / `Inter` / `Manrope` (manter a família oficial sem quebrar o layout).
- **H1 (Desktop)**: 48–72 px | **H1 (Mobile)**: 36–44 px.
- **Títulos de Secção**: 32–44 pt (bold/semibold, alinhamento consistente).
- **Corpo de Texto**: 16–18 px (18–22 pt para destaques), leading confortável (`leading-relaxed`).
- **Legendas e Badges**: 10–12 pt (tracking uppercase moderado).

### 2.3 Composição e Layout
- **Grelha**: 12 colunas, alinhamento preferencial à esquerda.
- **Margens**: Margens consistentes de ~5% (classe `container` centrada).
- **Formato Visual**: Aspect ratio 16:9 ou 4:3 para mídias; fotografias reais em grande escala.
- **Minimalismo e Limpeza**: Evitar sombras pesadas artificiais, gradientes saturados exagerados, setas decorativas repetitivas ou carrosséis poluídos.
- **Proibição de Bordas Coloridas em Imagens**: NUNCA utilizar faixas ou bordas coloridas inferiores em containers de imagem (ex.: `border-b-6 border-[#FF8200]`, `border-b-6 border-primary`). As imagens devem ser limpas, com cantos arredondados suaves e sem faixas artificiais na base.
- **Visibilidade de Fundos de Hero e Cabeçalhos**: Em todos os banners de cabeçalho e hero das páginas, a fotografia de fundo deve permanecer visível e nítida. Proibido usar opacidades baixas (como `opacity-35` ou `opacity-40`) ou coberturas pretas pesadas (80%-95%) que tornem o fundo escuro e opaco sem imagem aparente. Utilizar gradientes equilibrados (`from-black/55 via-black/40 to-black/70`) garantindo legibilidade do texto e destaque fotográfico.
- **Rigor Absoluto Bilingue (PT / EN)**: Em modo Português (`lang === 'pt'`), todos os títulos, botões e descrições devem estar em Português. Em modo Inglês (`lang === 'en'`), todos os títulos, botões e descrições devem estar em Inglês. Proibido misturar línguas ou deixar títulos em inglês quando o utilizador está em português.
- **Regra Geral de Cards (Universal)**:
  - **Padding**: Estritamente `10px` (`p-[10px]`).
  - **Raio da Borda (Border Radius)**: Estritamente `10px` (`rounded-[10px]`).
  - **Imagens Internas**: Raio harmonizado de `8px` (`rounded-[8px]`).
  - **Botões de Ação**: Raio de `10px` (`rounded-[10px]`).
  - **Proibição Absoluta de Badges Internos**: NUNCA colocar badges superiores como "01 / ENERGY SOLUTIONS", "02 / ENGINEERING SOLUTIONS", "01 / Energy Solutions", "02 / Engineering Solutions" ou "ÁREA EM DESTAQUE" dentro dos cards. Os cards devem ser limpos, com título directo, imagem e botões sóbrios.
  - **Secção de Destaques na Homepage**: Fundo azul institucional `#2878D4` para dividir visualmente a secção, contendo cards brancos (`bg-white`) com padding de 10px e raio de 10px, imagem 16:9 limpa sem blocos de "Covered Services" ou chips repetitivos, e botão de acção directo.
  - **Secção de Projectos em Destaque na Homepage**: Grelha de 3 projectos auditados organizados em linha (SKM Engineering, GAPI - INCUBOX 2, IJCSUD - Capela da Machava), com padding de 10px, raio de 10px e métricas oficiais, substituindo blocos 50/50 isolados.
- **Uma ideia por bloco**: 3 a 5 mensagens curtas por página/secção.

---

## 3. ARQUITETURA DE INFORMAÇÃO E SITEMAP

```mermaid
flowchart TD
    Home["Início (Homepage)"]
    About["Sobre nós"]
    Energy["Energia (Energy Solutions)"]
    Engineering["Engenharia (Engineering Solutions)"]
    Projects["Projectos (Portfólio com Filtro em Abas)"]
    ProjectDetail["Ficha Detalhada do Projecto (#project/:id)"]
    Contacts["Contactos (Formulário + Info Oficial)"]

    Home --> About
    Home --> Energy
    Home --> Engineering
    Home --> Projects
    Projects --> ProjectDetail
    Home --> Contacts
```

- **URLs e Idiomas**: Suporte bilingue (Português / Inglês). Estrutura clara via hash router (`#about`, `#service`, `#project`, `#contact`, etc.).
- **Cabeçalho**: Cabeçalho flutuante branco/vidro com logótipo oficial LECASU e navegação limpa.
- **Hero**: Fundo escuro institucional com fotografia de engenharia/energia e CTA claro.

---

## 4. REGISTO DOS PROJECTOS AUDITADOS E OFICIAIS (FONTE ÚNICA DA VERDADE)

O website possui **8 projectos oficiais e auditados** definidos em `src/data/projectsData.ts`. NUNCA inventar novos projectos sem dados oficiais:

1. **SKM Engineering** (`skm-engineering`)
   - *Cliente*: SKM Engineering (Autorizado)
   - *Localização*: Maputo, Moçambique
   - *Âmbito*: Central solar fotovoltaica de cobertura metálica com controlador Fuel Save sincronizado com geradores.
   - *Métricas Oficiais*: 80 kWp | Sincronismo diesel | 65% poupança de combustível diurno.
   - *Ano*: 2025 - 2026.
2. **GAPI - INCUBOX 2** (`incubox-2`)
   - *Cliente*: GAPI / Programa INCUBOX (Autorizado)
   - *Localização*: Cabo Delgado, Nampula & Niassa
   - *Âmbito*: Fabrico, montagem e comissionamento de cabines solares autónomas transportáveis.
   - *Métricas Oficiais*: 68.2 kWp | 11 cabines solares | 100% autonomia off-grid.
   - *Ano*: 2025.
3. **Igreja de Jesus Cristo dos Santos dos Últimos Dias - Capela da Machava** (`ijcsud-sistemas-fotovoltaicos`)
   - *Cliente*: Igreja de Jesus Cristo dos Santos dos Últimos Dias (Autorizado)
   - *Localização*: Província de Maputo
   - *Âmbito*: Sistema fotovoltaico com banco de baterias de lítio e comutação automática.
   - *Métricas Oficiais*: 3 x 12 kWp | 20 kWh armazenamento | Conclusão: 2025.
4. **Igreja de Jesus Cristo dos Santos dos Últimos Dias - Capela de Matola-Gare** (`ijcsud-projectos-residenciais`)
   - *Cliente*: Igreja de Jesus Cristo dos Santos dos Últimos Dias (Autorizado)
   - *Localização*: Cidade de Maputo
   - *Âmbito*: Estudos executivos e projectos de engenharia eléctrica residencial e institucional.
   - *Métricas Oficiais*: 10 residências | 100% projecto executivo | Ano: 2025.
5. **GAPI** (`gapi-agrovida-cabo-delgado`)
   - *Cliente*: GAPI (Autorizado)
   - *Localização*: Pemba, Cabo Delgado, Moçambique
   - *Âmbito*: Projecto AgroVida — unidade solar com armazenamento BESS.
   - *Métricas Oficiais*: 6.2 kWp | BESS | Ano de execução: 2026.
6. **GAPI / Fundação Aga Khan** (`gapi-aga-khan-agrovida`)
   - *Cliente*: GAPI / Fundação Aga Khan (Autorizado)
   - *Localização*: Montepuez, Cabo Delgado
   - *Âmbito*: Projecto AgroVida — cabine solar com banco de baterias para produtores rurais.
   - *Métricas Oficiais*: 6.2 kWp | 400 Ah banco de baterias | Ano: 2023.
7. **FDC — Fundação para o Desenvolvimento Comunitário** (`fdc-irrigacao-solar-guija`)
   - *Cliente*: FDC (Autorizado)
   - *Localização*: Gaza, Distrito de Guijá
   - *Âmbito*: Sistema solar para bombagem e irrigação agrícola comunitária.
   - *Métricas Oficiais*: 15 kWp | Bomba solar | 100% autossustentável.
8. **Quinta da Namaacha** (`quinta-namaacha`)
   - *Cliente*: Quinta da Namaacha (Privado)
   - *Localização*: Província de Maputo, Namaacha
   - *Âmbito*: Central solar fotovoltaica isolada com armazenamento em baterias de lítio.
   - *Métricas Oficiais*: 8 kWp | 15 kWh BESS | 100% autonomia fora da rede.

---

## 5. DADOS INSTITUCIONAIS E DE CONTACTO OFICIAIS

- **Razão Social**: LECASU LDA
- **Sede Física**: Rua da Mozal, Matola-Rio, 1115, Moçambique
- **Telefone Oficial**: `+258 85 550 0255`
- **Email Corporativo**: `info@lecasu.co.mz`
- **Canal do Formulário**: POST para `/contact.php` com reencaminhamento para `info@lecasu.co.mz`.

---

## 6. REGRAS TÉCNICAS E DE DEPLOYMENT

1. **Ambiente Local**: Testar sempre com `npm run build` ou `npx vite build` para garantir zero erros de TypeScript e compilação.
2. **Servidor em Manutenção vs Produção**:
   - `src/App.tsx`: `isMaintenanceMode = false` para visualização e testes em desenvolvimento local (`http://localhost:5173`).
   - `isMaintenanceMode = true` destina-se apenas a builds especiais de manutenção pública quando requisitado.
3. **Produção (cPanel / Git)**:
   - **NUNCA executar `git push` para o repositório remoto nem actualizar o cPanel sem autorização expressa e explícita do utilizador.**
   - O utilizador é a única autoridade para aprovação de conteúdo e publicação em produção.
