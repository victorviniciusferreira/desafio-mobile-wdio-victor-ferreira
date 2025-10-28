# 🤖 Automação Mobile - WebdriverIO

Projeto de automação de testes mobile para o aplicativo WDIO Demo App, desenvolvido com WebdriverIO, Appium e Allure Reports.

---

## 📋 Índice

- [Pré-requisitos](#-pré-requisitos)
- [Instalação](#-instalação)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Executando os Testes](#-executando-os-testes)
- [Relatórios](#-relatórios)
- [Suítes de Teste](#-suítes-de-teste)
- [Troubleshooting](#-troubleshooting)

---

## 🛠 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

### 1. Node.js e npm
- **Node.js** versão 18 ou superior
- Verificar instalação:
node --version
npm --version

text
- Download: https://nodejs.org/

### 2. Java JDK
- **JDK 11** ou superior
- Configurar variável `JAVA_HOME`
- Verificar instalação:
java -version

text
- Download: https://www.oracle.com/java/technologies/downloads/

### 3. Android Studio
- **Android Studio** com SDK Platform 33 ou superior
- Configurar variáveis de ambiente:
- `ANDROID_HOME`: Caminho para o SDK do Android
- Adicionar ao PATH: `%ANDROID_HOME%\platform-tools` e `%ANDROID_HOME%\tools`
- Download: https://developer.android.com/studio

### 4. Appium
- **Appium Server** 2.0 ou superior
- Instalar globalmente:
npm install -g appium

text
- Instalar driver do Android:
appium driver install uiautomator2

text
- Verificar instalação:
appium --version

text

### 5. Allure Commandline
- Para geração de relatórios
- Instalar globalmente:
npm install -g allure-commandline

text
- Verificar instalação:
allure --version

text

---

## 📦 Instalação

### 1. Clone o repositório
git clone <url-do-repositorio>
cd desafio-mobile-wdio


### 2. Instale as dependências
npm install


### 3. Configure o emulador ou dispositivo físico

#### Opção A: Emulador Android
1. Abra o Android Studio
2. Vá em **Tools > Device Manager**
3. Crie ou inicie um emulador Android
4. Verifique se o emulador está rodando:
adb devices


### 4. Inicie o Appium Server
Em um terminal separado, execute:
appium

O servidor deve iniciar na porta `4723` (padrão).

---

## 📁 Estrutura do Projeto

desafio-mobile-wdio/
│
├── apps/
│ └── android/
│ └── app-debug.apk # APK do app de teste
│
├── config/
│ ├── wdio.shared.conf.js # Configurações compartilhadas
│ └── wdio.android.conf.js # Configurações Android
│
├── test/
│ ├── pageobjects/ # Page Objects (padrão de design)
│ │ ├── BasePage.js
│ │ ├── HomePage.js
│ │ ├── LoginPage.js
│ │ ├── FormsPage.js
│ │ ├── SwipePage.js
│ │ ├── DragPage.js
│ │ └── WebViewPage.js
│ │
│ ├── specs/ # Arquivos de teste
│ │ ├── home.spec.js
│ │ ├── login.spec.js
│ │ ├── forms.spec.js
│ │ ├── swipe.spec.js
│ │ ├── drag.spec.js
│ │ └── webview.spec.js
│ │
│ └── helpers/
│ └── Utils.js # Funções utilitárias
│
├── screenshots/ # Screenshots automáticos
├── allure-results/ # Dados dos testes (gerado)
├── allure-report/ # Relatório HTML (gerado)
│
├── package.json
└── README.md


---

## 🚀 Executando os Testes

### Rodar todos os testes
npm run test:android

text

### Rodar teste específico
Home
npm run test:home

Login
npm run test:login

Formulários
npm run test:forms

Swipe
npm run test:swipe

Drag and Drop
npm run test:drag

WebView
npm run test:webview

text

### Rodar com especificação de arquivo
npx wdio run config/wdio.android.conf.js --spec=test/specs/login.spec.js

text

---

## 📊 Relatórios

### Gerar e Visualizar Relatório Allure

#### Opção 1: Gerar e abrir automaticamente
npm run allure:serve

text
O navegador abrirá automaticamente com o relatório.

#### Opção 2: Gerar relatório estático
npm run allure:generate

text
Depois abrir manualmente:
allure open

text

### Conteúdo do Relatório
- ✅ Total de testes executados (passados/falhados)
- 📊 Gráficos de sucesso e duração
- 📸 Screenshots automáticos (início e fim de cada teste)
- 📝 Logs detalhados de cada execução
- ⏱️ Tempo de execução por teste
- 🔄 Histórico de execuções

### Screenshots
Todos os testes geram screenshots automaticamente:
- **Início do teste**: Screenshot do estado inicial
- **Falhas**: Screenshot quando o teste falha
- **Fim do teste**: Screenshot do estado final

Screenshots são salvos em:
- `screenshots/` - Arquivos PNG com timestamp
- `allure-results/` - Anexados ao relatório Allure

---

## 🧪 Suítes de Teste

### Home Screen Tests
- Verificação da tela inicial
- Navegação entre abas do aplicativo
- **3 testes**

### Login Tests
- Validação de campos de login
- Preenchimento de email e senha
- Submissão de formulário
- **4 testes**

### Forms Screen Tests
- Preenchimento de campos de texto
- Ativação de switches
- Clique em botões e dismissal de alerts
- **4 testes**

### Swipe Screen Tests
- Navegação por carousel
- Swipes horizontais (esquerda e direita)
- **3 testes**

### Drag and Drop Tests
- Arrastar e soltar 9 peças (robô completo)
- Validação de posicionamento
- **3 testes** (3 linhas de 3 peças cada)

### WebView Tests
- Navegação para WebView
- Scrolls na página
- Interação com conteúdo web
- **3 testes**

**Total: 20 testes automatizados**

---

## 🐛 Troubleshooting

### Appium não conecta no emulador
Reiniciar ADB
adb kill-server
adb start-server
adb devices

text

### Erro "JAVA_HOME not set"
Configure a variável de ambiente:
Windows (CMD)
setx JAVA_HOME "C:\Program Files\Java\jdk-XX.X.X"

Windows (PowerShell)
[System.Environment]::SetEnvironmentVariable('JAVA_HOME', 'C:\Program Files\Java\jdk-XX.X.X', 'User')

Linux/Mac
export JAVA_HOME=/path/to/java

text

### Erro "ANDROID_HOME not set"
Configure a variável de ambiente:
Windows
setx ANDROID_HOME "%LOCALAPPDATA%\Android\Sdk"

Linux/Mac
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools

text

### Testes falhando randomicamente
- Verifique se o emulador/dispositivo não está travado
- Aumente os timeouts em `wdio.shared.conf.js`
- Certifique-se de que o Appium está rodando

### Allure não gera relatório
Limpar cache e regenerar
rm -rf allure-results allure-report
npm run test:android
npm run allure:serve

text

### Erros de dependências
Reinstalar dependências
rm -rf node_modules package-lock.json
npm install

text

---

## 📝 Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run test:android` | Executa todos os testes Android |
| `npm run test:home` | Executa testes da tela Home |
| `npm run test:login` | Executa testes de Login |
| `npm run test:forms` | Executa testes de Formulários |
| `npm run test:swipe` | Executa testes de Swipe |
| `npm run test:drag` | Executa testes de Drag and Drop |
| `npm run test:webview` | Executa testes de WebView |
| `npm run allure:generate` | Gera relatório Allure |
| `npm run allure:serve` | Gera e abre relatório Allure |

---

## 🛡️ Boas Práticas Implementadas

- ✅ **Page Object Model (POM)**: Separação clara entre lógica de teste e interação com elementos
- ✅ **DRY (Don't Repeat Yourself)**: Métodos reutilizáveis no BasePage
- ✅ **Logs informativos**: Mensagens claras durante a execução
- ✅ **Screenshots automáticos**: Evidências visuais de cada teste
- ✅ **Allure Reports**: Relatórios detalhados
- ✅ **Timeouts configuráveis**: Fácil ajuste de tempos de espera
- ✅ **Tratamento de erros**: Try/catch em operações críticas
- ✅ **Nomenclatura clara**: Nomes descritivos para testes e métodos

---

## 👨‍💻 Autor

**Victor Vinicius Ferreira**

---

## 📄 Licença

Este projeto foi desenvolvido como parte de um desafio técnico.

---

## 🆘 Suporte

Para problemas ou dúvidas:
1. Verifique a seção [Troubleshooting](#-troubleshooting)
2. Consulte a documentação oficial:
   - [WebdriverIO](https://webdriver.io/)
   - [Appium](https://appium.io/)
   - [Allure](https://docs.qameta.io/allure/)