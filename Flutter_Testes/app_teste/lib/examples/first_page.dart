import 'package:app_teste/examples/home_page.dart';
import 'package:app_teste/examples/profile_page.dart';
import 'package:app_teste/examples/second_page.dart';
import 'package:app_teste/examples/setings_page.dart';
import 'package:flutter/material.dart';
import 'package:app_teste/examples/profile_page.dart';

class FirstPage extends StatefulWidget {
  const FirstPage({super.key});

  @override
  State<FirstPage> createState() => _FirstPageState();
}

class _FirstPageState extends State<FirstPage> {
  int _selectedIndex = 0;

  void _navigateBottomBar(int index) {
    setState(() {
      _selectedIndex = index;
    });
  }

  final List _pages = [HomePage(), ProfilePage(), SettingsPage()];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        centerTitle: true,
        title: Text("1st Page"),
        backgroundColor: Colors.blueAccent,
        actions: [
          IconButton(
            icon: Icon(
              //lado direito
              Icons.arrow_forward,
              color: Colors.white,
              size: 24,
            ),
            onPressed: () {
              Navigator.pushNamed(context, '/mainpage');
            },
          ),
        ],
      ),
      drawer: Drawer(
        backgroundColor: Colors.deepPurple[100],
        child: Column(
          children: [
            //aumenta o icone e coloca o nome de lado
            DrawerHeader(
              child: Column(
                // mainAxisAlignment: MainAxisAlignment.center,
                // crossAxisAlignment: CrossAxisAlignment.center,
                children: [
                  // coloca  o icone centralizado na linha
                  Icon(Icons.account_circle, size: 90),
                  Text("User"),
                ],
              ),
            ),

            ListTile(
              leading: Icon(Icons.home),
              title: Text("H O M E"),
              onTap: () {
                Navigator.pop(context);
                Navigator.pushNamed(context, '/homepage');
              },
            ),

            ListTile(
              leading: Icon(Icons.settings),
              title: Text("S E T T I N G S"),
              onTap: () {
                Navigator.pop(context);
                Navigator.pushNamed(context, '/settingspage');
              },
            ),
          ],
        ),
      ),
      body: _pages[_selectedIndex],

      // Center(
      //   child: ElevatedButton(
      //     child: Text("Go to Second Page"),
      //     onPressed: () {
      //       // Navigator.push(
      //       //   context,
      //       //   MaterialPageRoute(builder: (_) => SecondPage()),
      //       // );
      //       Navigator.pushNamed(context, '/secondpage');
      //     },
      //   ),
      // ),
      bottomNavigationBar: BottomNavigationBar(
        currentIndex: _selectedIndex,
        onTap: _navigateBottomBar,
        backgroundColor: Colors.blue,

        items: [
          BottomNavigationBarItem(icon: Icon(Icons.home), label: "Home"),
          BottomNavigationBarItem(icon: Icon(Icons.person), label: "Profile"),
          BottomNavigationBarItem(
            icon: Icon(Icons.settings),
            label: "Settings",
          ),
        ],
      ),
    );
  }
}
