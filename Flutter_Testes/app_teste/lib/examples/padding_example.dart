import 'package:flutter/material.dart';

class PaddingExample extends StatelessWidget {
  const PaddingExample({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Padding')),
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(32),
          child: Container(
            color: Colors.green,
            child: const Text('Com padding'),
          ),
        ),
      ),
    );
  }
}
