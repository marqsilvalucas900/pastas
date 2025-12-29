import 'package:app_teste/examples/lembrete.dart';
import 'package:app_teste/examples/profile_page.dart';
import 'package:app_teste/examples/todo_page.dart';
import 'package:app_teste/examples/user_database_test.dart';
import 'package:flutter/material.dart';

import 'examples/container_example.dart';
import 'examples/sizedbox_example.dart';
import 'examples/padding_example.dart';
import 'examples/align_example.dart';
import 'examples/center_example.dart';
import 'examples/testes.dart';
import 'examples/first_page.dart';
import 'examples/second_page.dart';
import 'examples/home_page.dart';
import 'examples/setings_page.dart';
import 'examples/contador.dart';
import 'examples/user_database_test.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Layout Básico',
      home: const ExamplesHome(),
      routes: {
        '/firstpage': (context) => const FirstPage(),
        '/secondpage': (context) => const SecondPage(),
        '/homepage': (context) => const HomePage(),
        '/settingspage': (context) => const SettingsPage(),
        '/mainpage': (context) => const MyApp(),
        '/profilepage': (context) => const ProfilePage(),
        '/todoPage': (context) => const UserDatabaseTest(),
      },
    );
  }
}

class ExamplesHome extends StatelessWidget {
  const ExamplesHome({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Exemplos de Layout')),
      body: ListView(
        children: [
          _ExampleTile(title: 'Container', page: const ContainerExample()),
          _ExampleTile(title: 'SizedBox', page: const SizedBoxExample()),
          _ExampleTile(title: 'Padding', page: const PaddingExample()),
          _ExampleTile(title: 'Align', page: const AlignExample()),
          _ExampleTile(title: 'Center', page: const CenterExample()),
          _ExampleTile(title: 'testes', page: const Testes()),
          _ExampleTile(title: 'First Page', page: const FirstPage()),
          _ExampleTile(title: 'Second Page', page: const SecondPage()),
          _ExampleTile(title: 'Meu Contador', page: const Contador()),
          _ExampleTile(title: "To Do", page: ToDoPage()),
          _ExampleTile(title: "User Database", page: const UserDatabaseTest()),
        ],
      ),
    );
  }
}

class _ExampleTile extends StatelessWidget {
  final String title;
  final Widget page;

  const _ExampleTile({required this.title, required this.page});

  @override
  Widget build(BuildContext context) {
    return ListTile(
      title: Text(title),
      trailing: const Icon(Icons.arrow_forward),
      onTap: () {
        Navigator.push(context, MaterialPageRoute(builder: (_) => page));
      },
    );
  }
}
