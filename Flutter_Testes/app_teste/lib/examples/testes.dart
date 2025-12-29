import 'package:flutter/material.dart';

class Testes extends StatelessWidget {
  const Testes({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      home: Scaffold(
        backgroundColor: Colors.blue[100],
        appBar: AppBar(
          //   centraliza o texto do appbar
          centerTitle: true,
          title: const Text(
            'My App Bar',
            style: TextStyle(color: Colors.white),
          ),
          elevation: 0,
          leading: Icon(Icons.menu, color: Colors.white),
          actions: [
            IconButton(
              onPressed: () {},
              icon: Icon(Icons.logout, color: Colors.white),
            ),
          ],
          backgroundColor: Colors.deepPurple,
        ),
        // body: Center(
        //   child: Container(
        //     width: 300,
        //     height: 300,
        //     decoration: BoxDecoration(
        //       borderRadius: BorderRadius.circular(10),
        //       color: Colors.deepPurple,
        //     ),
        //     //   padding: const EdgeInsets.all(25),
        //     //   padding: EdgeInsets.symmetric(vertical: 50, horizontal: 25),
        //     //   padding: EdgeInsets.only(top: 50, bottom: 50, left: 25, right: 25),
        //     padding: EdgeInsets.all(25),
        //     child: Icon(Icons.person, size: 69, color: Colors.white),
        //   ),
        // ),
        body: Center(
          child: GestureDetector(
            onTap: () {
              print("Foi pressionado!");
            },
            child: Container(
              height: 200,
              width: 200,
              color: Colors.deepPurple[200],
              child: Center(child: Text("Tap me!")),
            ),
          ),
          //para o widget Column pode-se usar o
          //mainAxisAlignment: MainAxisAlignment.spaceEvenly,
          //   scrollDirection: Axis.horizontal,
          //   children: [
          //     três boxs
          //     Container(color: Colors.red, height: 100, width: 200),
          //     Container(color: Colors.green, height: 100, width: 200),
          //     Container(color: Colors.blue, height: 100, width: 200),
          //   ],
          // ),
        ),
      ),
    );
  }
}
