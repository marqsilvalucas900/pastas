import 'package:flutter/material.dart';

class SizedBoxExample extends StatelessWidget {
  const SizedBoxExample({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('SizedBox')),
      body:Center(
        child:Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: const [
            Text('Texto acima'),
            SizedBox(height: 20),
            Text('Texto abaixo'),
          ],
        ),
      ),
    );
  }
}
