import 'package:flutter/material.dart';

void main() => runApp(FruitShopApp());

class FruitShopApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Fruit Shop',
      theme: ThemeData(primarySwatch: Colors.green),
      home: FruitListScreen(),
    );
  }
}

class FruitListScreen extends StatelessWidget {
  final fruits = [
    {'name': 'Apple', 'price': 2.0},
    {'name': 'Banana', 'price': 1.5},
    {'name': 'Mango', 'price': 3.0},
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Fruits')),
      body: ListView.builder(
        itemCount: fruits.length,
        itemBuilder: (context, index) {
          final fruit = fruits[index];
          return ListTile(
            title: Text(fruit['name']),
            subtitle: Text('\$${fruit['price']}'),
            trailing: Icon(Icons.add_shopping_cart),
            onTap: () {
              // Add to cart logic here
            },
          );
        },
      ),
    );
  }
}