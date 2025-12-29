// // Importa a biblioteca principal do Flutter para UI Material Design.
// // Sem isso, você não tem widgets básicos como Text, Scaffold, etc.
// import 'package:flutter/material.dart';

// /// Função principal do programa Dart.
// /// Todo programa Dart começa obrigatoriamente aqui.
// void main() {
//   // runApp recebe um Widget e o injeta na engine do Flutter.
//   // A partir daqui, tudo vira uma árvore de widgets.
//   runApp(const MyApp());
// }

// /// Declaração de uma classe chamada MyApp.
// /// Ela herda de StatelessWidget, ou seja:
// /// - NÃO possui estado mutável
// /// - Sua UI depende apenas dos parâmetros recebidos
// class MyApp extends StatelessWidget {

//   // Construtor da classe.
//   // "const" indica que esse objeto pode ser criado em tempo de compilação,
//   // o que ajuda na performance e otimizações internas.
//   const MyApp({super.key});

//   // Método obrigatório de StatelessWidget.
//   // build descreve COMO a UI deve ser naquele momento.
//   @override
//   Widget build(BuildContext context) {

//     // MaterialApp é um widget especial que configura o app inteiro.
//     return MaterialApp(

//       // Título do aplicativo (usado pelo sistema operacional).
//       title: 'Estrutura Flutter',

//       // Tema global do app.
//       theme: ThemeData(

//         // Define esquema de cores a partir de uma cor base.
//         colorScheme: ColorScheme.fromSeed(
//           seedColor: Colors.deepPurple,
//         ),

//         // Ativa Material Design 3.
//         useMaterial3: true,
//       ),

//       // home define a rota inicial do aplicativo.
//       // Aqui indicamos QUAL TELA será exibida primeiro.
//       home: const HomePage(),
//     );
//   }
// }

// /// Declaração de uma TELA.
// /// Apesar do nome, Flutter não tem conceito técnico de "tela".
// /// Isso é apenas uma convenção arquitetural.
// class HomePage extends StatelessWidget {

//   // Construtor constante.
//   const HomePage({super.key});

//   @override
//   Widget build(BuildContext context) {

//     // Scaffold fornece a estrutura visual básica de uma tela:
//     // AppBar, corpo, FAB, Drawer, etc.
//     return Scaffold(

//       // Barra superior da tela.
//       appBar: AppBar(

//         // Texto exibido no topo.
//         title: const Text('Página Inicial'),
//       ),

//       // Corpo principal da tela.
//       body: const Center(

//         // Centraliza seu filho na tela.
//         child: CounterSection(),
//       ),
//     );
//   }
// }

// /// Widget que representa uma SEÇÃO da tela.
// /// Aqui escolhemos StatefulWidget porque ele TEM estado mutável.
// class CounterSection extends StatefulWidget {

//   const CounterSection({super.key});

//   // Cria o objeto de estado associado a este widget.
//   @override
//   State<CounterSection> createState() => _CounterSectionState();
// }

// /// Classe de estado do CounterSection.
// /// O "_" no início torna a classe privada ao arquivo.
// class _CounterSectionState extends State<CounterSection> {

//   // Variável de estado.
//   // Sempre que ela mudar, a UI pode ser reconstruída.
//   int counter = 0;

//   // Método que altera o estado.
//   void increment() {

//     // setState avisa ao Flutter:
//     // "o estado mudou, reconstrua a UI dependente disso".
//     setState(() {
//       counter++;
//     });
//   }

//   // Método build do estado.
//   // Sempre que setState é chamado, este método roda novamente.
//   @override
//   Widget build(BuildContext context) {

//     // Column organiza widgets verticalmente.
//     return Column(

//       // Define que a coluna ocupa apenas o espaço necessário.
//       mainAxisSize: MainAxisSize.min,

//       // Lista de widgets filhos.
//       children: [

//         // Widget de texto.
//         Text(
//           'Valor atual:',

//           // Obtém o estilo do tema global.
//           style: Theme.of(context).textTheme.titleMedium,
//         ),

//         // Espaçamento vertical.
//         const SizedBox(height: 8),

//         // Texto exibindo o valor do contador.
//         Text(
//           '$counter', // Interpolação de string.
//           style: Theme.of(context).textTheme.displayMedium,
//         ),

//         // Mais espaçamento.
//         const SizedBox(height: 16),

//         // Botão elevado do Material Design.
//         ElevatedButton(

//           // Função executada ao clicar.
//           onPressed: increment,

//           // Conteúdo do botão.
//           child: const Text('Incrementar'),
//         ),
//       ],
//     );
//   }
// }
