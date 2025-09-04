package com.fruitshop.demo;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
public class FruitController {
    @GetMapping("/api/fruits")
    public List<Fruit> getFruits() {
        return List.of(
            new Fruit("Apple", 2.0),
            new Fruit("Banana", 1.5),
            new Fruit("Mango", 3.0)
        );
    }
}

class Fruit {
    public String name;
    public double price;
    public Fruit(String name, double price) {
        this.name = name;
        this.price = price;
    }
}