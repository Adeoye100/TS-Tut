// Protected -> class, subclass

class animal {
    protected energy = 23

    eat(amount : number){
        this.energy = Math.min(100, this.energy + amount);
    }
}

class Animal {
}

class Dog extends Animal{
    private energy: number | undefined;
    run(){
        this.energy -= 10
    }

    status(){
        return this.energy
    }
}

const d = new Dog();
d.eat(10);
d.run();
console.log(d.status());

// d.energy