export class Player {
  static XP_PER_LEVEL = 100;

  constructor(name, level = 1, xp = 0) {
    this.name = name;
    this.level = level;
    this.xp = xp;
  }

  info() {
    console.log(`${this.name} ha alcanzado el nivel ${this.level}! (XP: ${this.xp})`);
  }

  gainXp(points) {
    if (typeof points !== "number" || points <= 0) return;
    this.xp += points;
    this.#checkLevelUp();
  }

  #checkLevelUp() {
    while (this.xp >= Player.XP_PER_LEVEL) {
      this.level += 1;
      this.xp -= Player.XP_PER_LEVEL;
      console.log(`${this.name} ha subido de nivel! Ahora es nivel ${this.level}.`);
    }
  }
}
const p = new Player("Tara", 5, 90);
p.info(); 
p.gainXp(15);      
p.info();       
p.gainXp(205);     
p.info();   
