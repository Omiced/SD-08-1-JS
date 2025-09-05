export class Player {
  constructor(name, level = 1) {
    this.name = name;
    this.level = level;
  }

  info() {
    return `${this.name} ha alcanzado el nivel ${this.level}!`;
  }
}

export class Group {
  constructor() {
    this.members = [];
  }

  addPlayer(player) {
    if (player instanceof Player) {
      this.members.push(player);
      console.log(`${player.name} fue añadido al grupo.`);
    } else {
      console.log("Solo se pueden añadir objetos de tipo Player.");
    }
  }

  removePlayer(name) {
    const index = this.members.findIndex(p => p.name === name);
    if (index !== -1) {
      const removed = this.members.splice(index, 1)[0];
      console.log(`${removed.name} fue eliminado del grupo.`);
    } else {
      console.log(`El jugador ${name} no se encontró en el grupo.`);
    }
  }

  showGroup() {
    console.log("Miembros del grupo:");
    this.members.forEach(p => console.log(p.info()));
  }
}
const luffy = new Player("Luffy", 19);
const zoro = new Player("Zoro", 18);
const nami = new Player("Nami", 10);

const strawHats = new Group();
strawHats.addPlayer(luffy);
strawHats.addPlayer(zoro);
strawHats.addPlayer(nami);

strawHats.showGroup();

strawHats.removePlayer("Zoro");

strawHats.showGroup();
