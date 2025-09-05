export class Player {
  constructor(name, level) {
    this.name = name;  
    this.level = level; 
  }
}

const player1 = new Player("Arthur", 5);
console.log(player1); 
