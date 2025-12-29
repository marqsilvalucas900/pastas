import 'package:flutter/material.dart';

class Contador extends StatefulWidget {
  const Contador({super.key});

  @override
  State<Contador> createState() => _ContadorState();
}

class _ContadorState extends State<Contador> {
  int _value = 0;

  void _incrementValue() {
    setState(() {
      _value += 1;
    });
  }

  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text("Canabis")),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text('$_value'),
            ElevatedButton(
              child: Text("Fume Aqui!"),
              onPressed: () {
                _incrementValue();
                print(_value);
              },
            ),
          ],
        ),
      ),
    );
  }
}
