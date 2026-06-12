# EduControl

EduControl é um aplicativo mobile desenvolvido com Expo e React Native para auxiliar na organização de estudos para concursos. O sistema permite cadastrar concursos, matérias, tarefas e revisões espaçadas, além de acompanhar o desempenho do estudante.

## Objetivo do projeto

O objetivo do projeto é oferecer uma forma simples de organizar a rotina de estudos, controlando tarefas pendentes, tarefas concluídas e revisões futuras. O aplicativo também possui separação de dados por usuário e uma área administrativa para acompanhamento geral.

## Funcionalidades

* Cadastro e login de usuários
* Recuperação de senha
* Validação de e-mail e senha
* Cadastro, edição e exclusão de concursos
* Cadastro, edição e exclusão de matérias
* Cadastro, edição, conclusão e exclusão de tarefas
* Geração automática de revisões espaçadas ao concluir uma tarefa
* Revisões programadas para 1, 3 e 7 dias após o estudo
* Filtros para tarefas e revisões
* Tela de desempenho por matéria
* Painel administrativo com resumo geral do sistema
* Exclusão de contas comuns pelo administrador
* Exclusão da própria conta pelo usuário comum
* Separação de dados entre usuários

## Tecnologias utilizadas

* React Native
* Expo
* TypeScript
* Expo Router
* Expo SQLite
* React Native Web
* React Native Safe Area Context
* Expo Vector Icons

## Banco de dados

O projeto utiliza SQLite local por meio da biblioteca Expo SQLite. Os dados são armazenados no próprio dispositivo durante o uso do aplicativo.

Principais tabelas utilizadas:

* users
* session
* concursos
* materias
* tarefas
* revisoes

## Acesso administrativo

O aplicativo possui uma conta administrativa fixa para visualização dos dados gerais do sistema.

E-mail:

```txt
admin@educontrol.com
```

Senha:

```txt
admin123
```

## Como executar o projeto

Primeiro, instale as dependências:

```bash
npm install
```

Depois, execute o projeto:

```bash
npx expo start
```

Para limpar o cache antes de executar:

```bash
npx expo start -c
```

Após iniciar o Expo, abra o aplicativo no celular utilizando o Expo Go.

## Observação sobre execução

O projeto foi desenvolvido e testado principalmente em dispositivo móvel utilizando o Expo Go. Como o aplicativo utiliza SQLite local, o foco da execução é no ambiente mobile.

## Estrutura principal do projeto

```txt
app
src
  database
  screens
assets
components
constants
hooks
```

A pasta `app` contém as rotas do Expo Router.
A pasta `src/database` contém os arquivos responsáveis pelo banco de dados.
A pasta `src/screens` contém as telas principais do aplicativo.

## Principais telas

* Login
* Recuperação de senha
* Concursos
* Matérias
* Tarefas
* Revisões
* Desempenho
* Login administrativo
* Painel administrativo

## Dificuldades encontradas

Durante o desenvolvimento, uma das dificuldades foi a execução pelo Android Studio, pois o computador não suportou bem o emulador por limitação de memória. Por isso, os testes foram realizados principalmente pelo Expo Go no celular.

Outra dificuldade foi ajustar a rolagem das telas, principalmente nas listas de tarefas e revisões. Também foram feitos ajustes nas rotas, no banco de dados e na separação dos dados entre usuários.

## Status do projeto

O projeto está funcionando com as principais funcionalidades solicitadas:

* Login de usuário comum
* Login administrativo
* Cadastro de concursos, matérias e tarefas
* Revisões espaçadas
* Desempenho
* Exclusão de conta
* Separação de dados por usuário
* Painel administrativo
