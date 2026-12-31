class Dog {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  bark() {
    console.log(`${this.name} is barking!`);
  }

  wagTail() {
    console.log(`${this.name} is wagging its tail!`);
  }
}

const dog1 = new Dog("Max", 4);
const dog2 = new Dog("Sam", 2);
const dog3 = new Dog("Joy", 6);

dog1.bark();    // Max is barking!
dog2.bark();    // Sam is barking!
dog3.wagTail(); // Joy is wagging its tail!

console.log(dog1.bark === dog2.bark); // true