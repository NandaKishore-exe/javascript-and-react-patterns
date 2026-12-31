# Prototype Pattern

**Reference:** https://javascriptpatterns.vercel.app/patterns/design-patterns/prototype-pattern

## What is it?

The Prototype Pattern lets objects share common properties and methods through a prototype instead of creating a separate copy of each method for every object.

## Example: Dog

```javascript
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
```

## How it works

- `constructor()` assigns each dog its own `name` and `age`.
- Methods declared in the class body are placed on `Dog.prototype`.
- Each Dog object is linked to `Dog.prototype`.
- When JavaScript cannot find a method on the object itself, it looks up the prototype chain.
- `this` refers to the object that calls the method.

## Important checks

```javascript
console.log(dog1.bark === dog2.bark); // true
console.log(dog1.hasOwnProperty("bark")); // false
console.log(dog1.hasOwnProperty("name")); // true
```

- `true`: both objects use the same shared `bark` function.
- `false`: `bark` is not an own property of `dog1`; it is found on its prototype.
- `true`: `name` is an own property of `dog1`.

## Advantages

- Methods can be shared instead of recreated for every instance.
- Reduces duplicated method definitions.
- Keeps common behavior in one place.

## Disadvantage

- Complex prototype chains can make it harder to understand where a property or method comes from.

## Quick revision

| Term | Meaning |
|---|---|
| Prototype | An object another object can inherit from |
| `Dog.prototype` | Holds methods shared by Dog instances |
| `this` | Refers to the object calling the method |
| Prototype chain | The lookup path JavaScript follows to find a property or method |
| `new Dog()` | Creates an instance linked to `Dog.prototype` |

**Remember:** Each dog has its own data, but the dogs share methods through `Dog.prototype`.

**Note:** JavaScript classes use prototypes internally. Methods written in the class body are placed on the class's prototype, rather than copied onto every instance.
