# PRD — DOCUMENTO DE REQUISITOS DE PRODUTO & DESIGN SYSTEM
## Website Institucional da LECASU LDA (Moçambique)
*Versão 2.1 — Novembro de 2026 | Fonte Única de Verdade (Single Source of Truth)*

---

## 1. VISÃO GERAL DO PRODUTO

### 1.1 Objetivo
O website institucional da **LECASU LDA** tem como missão apresentar com rigor técnico, elegância visual e autoridade comprovada a capacidade da empresa em duas frentes de actuação de engenharia em Moçambique:
1. **Soluções de Energia (Energy Solutions)**: Solar fotovoltaico, sistemas híbridos, armazenamento em baterias (BESS), micro-redes, auditorias de eficiência e O&M.
2. **Soluções de Engenharia (Engineering Solutions)**: Engenharia eléctrica, instalações especiais, automação e controlo, infra-estruturas críticas e alimentação contínua.

### 1.2 Princípio Inviolável de Governação de Conteúdo e Arquitectura
> **REGRA DE OURO & TOLERÂNCIA ZERO**:
> 1. **Proibição de Conteúdo Inventado**: Nenhum agente de desenvolvimento ou colaborador tem permissão para fabricar, inventar ou alterar dados de projectos, métricas financeiras/operacionais, clientes fictícios ou descrições técnicas sem confirmação oficial expressa. Fichas técnicas adicionais só entram no sistema após confirmação de fornecedor e âmbito pelo cliente.
> 2. **Proibição de Secções Não Solicitadas**: NUNCA adicionar secções, caixas decorativas, banners de CTA ou blocos extras sem instrução expressa do cliente.
> 3. **Intervenções Cirúrgicas e Zero Duplicações**: Qualquer alteração deve ser cirúrgica, focada no que foi pedido, sem duplicar informações, botões ou criar pílulas/badges redundantes ("01 / Energy Solutions", "02 / Engineering Solutions", "Área de Actuação", "Área em Destaque") que cansem o visitante.

---

## 2. ARQUITETURA DE INFORMAÇÃO & NAVEGAÇÃO

### 2.1 Estrutura do Menu Superior
O cabeçalho flutuante adota fundo branco/translúcido (`bg-white/95 backdrop-blur-xl`) com logótipo oficial em bloco preto contrastante e navegação centrada:
- **Início**: Página inicial executiva com visão geral das duas divisões e destaques.
- **Sobre nós**: Apresentação institucional, propósito, equipa e compromisso em Moçambique.
- **Energia (Energy Solutions)**: Catálogo das áreas de produção, armazenamento e mini-redes solares.
- **Engenharia (Engineering Solutions)**: Projectos eléctricos, infra-estruturas críticas e automação.
- **Projectos**: Fichas técnicas auditadas com filtros em abas rápidas.
- **Contactos**: Dados oficiais, localização física em Matola-Rio e formulário directo para `info@lecasu.co.mz`.
- **Seletor de Idioma**: Alternância instantânea PT / EN.

---

## 3. DESIGN SYSTEM & IDENTIDADE VISUAL

### 3.1 Paletas Cromáticas por Divisão

#### 01 / Corporate / Institucional
- Fundo e Estrutura: `#101010` (Preto profundo), `#252525` (Grafite institucional)
- Superfícies Neutras: `#FFFFFF` (Branco puro), `#E9E9E9` (Bordas e cinza claro)

#### 02 / Energy Solutions
- Primária de Energia: `#FF8200` (Laranja da marca LECASU)
- Acento Luminoso: `#FFAA42` (Laranja quente)
- Contrastes: `#FFFFFF` e `#151515`

#### 03 / Engineering Solutions
- Fundo Técnico: `#101216`, `#222831`
- Acento Tecnológico: `#2878D4` (Azul de precisão — **acento tecnológico que nunca substitui o laranja institucional**)
- Superfície Clara: `#E9EDF2`

#### 04 / Contactos & Ações
- Preto `#101010`, Grafite `#252525`, Branco `#FFFFFF` e Laranja `#FF8200`.

### 3.2 Tipografia e Escalas
- **Família Tipográfica**: `Instrument Sans` (com fallback para `Inter` / sans-serif nativa).
- **H1 Desktop**: 48 a 72 px (line-height 1.1).
- **H1 Mobile**: 36 a 44 px.
- **Títulos de Secção (H2/H3)**: 32 a 44 pt.
- **Corpo de Texto (Body)**: 16 a 18 px (18 a 22 pt para destaques editoriais).
- **Legendas e Badges**: 10 a 12 pt, uppercase, tracking balanceado.

### 3.3 Regras de Composição Visual
- Proporção 16:9 ou 4:3 para mídias fotográficas.
- Grelha estrita de 12 colunas com margens consistentes de ~5% (classe `container`).
- Alinhamento preferencial à esquerda para legibilidade técnica.
- 3 a 5 mensagens concisas por bloco.
- Proibição de sombras pesadas ou artificiais, gradientes saturados em excesso e ornamentos desnecessários.

---

## 4. ESPECIFICAÇÃO DE CARTÕES (BRAND CARDS)

### 4.1 Padrão Geral e Universal de Cards (Projectos e Serviços)
- **Fundo**: Branco puro (`bg-white`) ou tema escuro conforme a página.
- **Espaçamento Interno (Padding)**: Estritamente `10px` (`p-[10px]`) em todos os cards.
- **Raio da Borda (Border Radius)**: Estritamente `10px` (`rounded-[10px]`) em todos os cards.
- **Imagens Internas**: Cantos harmonizados em `rounded-[8px]`.
- **Botões de Ação**: Cantos arredondados em `rounded-[10px]`.
- **Proibição Absoluta de Badges Redundantes**: Proibido incluir etiquetas do tipo "01 / ENERGY SOLUTIONS", "02 / ENGINEERING SOLUTIONS", "01 / Energy Solutions", "02 / Engineering Solutions" ou "ÁREA EM DESTAQUE" no topo interno dos cards. O card deve abrir directamente com o título e conteúdo limpo.
- **Secção de Destaques na Homepage**: Fundo azul institucional `#2878D4` atuando como divisor de secção, com cards brancos de `rounded-[10px]` e `p-[10px]`, imagem 16:9 limpa sem blocos de chips ou "Covered Services".
- **Secção de Projectos em Destaque na Homepage**: Grelha de 3 projectos auditados organizados em linha (SKM Engineering, GAPI - INCUBOX 2, IJCSUD - Capela da Machava), com padding de 10px, raio de 10px e métricas oficiais, substituindo blocos 50/50 isolados.
- **Tipografia Interna**:
  - Título em `text-xl font-bold text-[#101010]`.
  - Descrição técnica concisa em `text-sm text-gray-600 line-clamp-3`.
  - Botão de ação sóbrio e sem efeitos de hover agressivos.
- **Grelha**: 3 cards por linha em telas desktop (`lg:grid-cols-3`) ou 2 blocos de destaque lado a lado (`lg:grid-cols-2`).

---

## 5. ESPECIFICAÇÃO DE FILTRO EM ABAS (PROJECTOS)

A navegação no portfólio de projectos elimina caixas de seleção suspensas (selects) e adota **Abas Horizontais (Pill Tabs)**:
- **Abas Disponíveis**:
  1. *Todos os Projectos*
  2. *Solar e Híbridos*
  3. *Armazenamento BESS*
  4. *Mini-redes & Rural*
  5. *Engenharia Eléctrica*
- **Estado Ativo**: Fundo preto `#101010`, texto branco, badge numérica em laranja `#FF8200`.
- **Estado Inativo**: Fundo transparente, texto cinza escuro `#252525`, badge numérica cinza claro, hover suave.

---

## 6. INVENTÁRIO DOS 8 PROJECTOS AUDITADOS E OFICIAIS

| ID do Projecto | Título & Cliente | Localização | Âmbito Técnico | Métricas Auditadas |
| :--- | :--- | :--- | :--- | :--- |
| `skm-engineering` | SKM Engineering (Autorizado) | Maputo | Central solar em cobertura com sincronismo solar-diesel (Fuel Save) | 80 kWp / Sincronismo diesel / 65% poupança |
| `incubox-2` | GAPI - INCUBOX 2 (Autorizado) | Cabo Delgado, Nampula & Niassa | Cabines solares autónomas transportáveis para comunidades rurais | 68.2 kWp / 11 cabines / 100% autonomia |
| `ijcsud-sistemas-fotovoltaicos` | Capela da Machava - IJCSUD (Autorizado) | Província de Maputo | Central solar fotovoltaica com banco de baterias de lítio e comutação instantânea | 3 x 12 kWp / 20 kWh BESS / 2025 |
| `ijcsud-projectos-residenciais` | Capela de Matola-Gare - IJCSUD (Autorizado) | Cidade de Maputo | Projecto executivo de instalações eléctricas e iluminação | 10 residências / 100% projecto executivo / 2025 |
| `gapi-agrovida-cabo-delgado` | GAPI AgroVida (Autorizado) | Pemba, Cabo Delgado | Unidade solar e BESS de apoio à produção agro-alimentar | 6.2 kWp / BESS / 2026 |
| `gapi-aga-khan-agrovida` | GAPI / Fundação Aga Khan (Autorizado) | Montepuez, Cabo Delgado | Cabine solar e banco de baterias para produtores locais | 6.2 kWp / 400 Ah baterias / 2023 |
| `fdc-irrigacao-solar-guija` | FDC — Fundação para o Desenv. Comunitário | Gaza, Guijá | Sistema de bombagem solar e irrigação contínua | 15 kWp / Bomba solar / 100% autossustentável |
| `quinta-namaacha` | Quinta da Namaacha (Privado) | Província de Maputo | Central fotovoltaica isolada com baterias para autonomia residencial e agrícola | 8 kWp / 15 kWh / 100% off-grid |

---

## 7. DADOS INSTITUCIONAIS AUDITADOS

- **Entidade**: LECASU LDA
- **Endereço**: Rua da Mozal, Matola-Rio, 1115, Moçambique
- **Linha Telefónica**: `+258 85 550 0255`
- **Email Corporativo**: `info@lecasu.co.mz`
- **Endpoint do Formulário**: `/contact.php` (PHP Mailer validado no servidor cPanel).

---

## 8. PROTOCOLO DE DESENVOLVIMENTO E IMPLANTAÇÃO (DEPLOYMENT)

1. **Desenvolvimento Local**:
   - `src/App.tsx` mantém `isMaintenanceMode = false` para visualização em `http://localhost:5173`.
   - Compilação validada via `npx vite build` (zero erros TypeScript / Tailwind).
2. **Controlo de Versão**:
   - Todo o código reside no branch `main`.
   - Modificações de design ou novas páginas só podem receber textos oficiais enviados pelo cliente.
3. **Produção**:
   - Só efectuar envio ao repositório ou atualização no cPanel com ordem directa e explícita do utilizador.
