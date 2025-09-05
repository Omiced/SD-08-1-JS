export class Player {
  constructor(name, level = 1) {
    this.name = name;
    this.level = level;
    this.inventory = {};
  }

  info() {
    return `${this.name} ha alcanzado el nivel ${this.level}!`;
  }

  addItem(item, cantidad = 1) {
    if (!this.inventory[item]) {
      this.inventory[item] = 0;
    }
    this.inventory[item] += cantidad;
    console.log(`${this.name} obtuvo ${cantidad} ${item}(s).`);
  }
  removeItem(item, cantidad = 1) {
    if (!this.inventory[item]) {
      console.log(`${this.name} no tiene ${item} en el inventario.`);
      return;
    }
    if (this.inventory[item] < cantidad) {
      console.log(`${this.name} no tiene suficientes ${item} para eliminar.`);
      return;
    }
    this.inventory[item] -= cantidad;
    if (this.inventory[item] === 0) {
      delete this.inventory[item];
    }
    console.log(`${this.name} perdió ${cantidad} ${item}(s).`);
  }
  showInventory() {
    console.log(`Inventario de ${this.name}:`);
    if (Object.keys(this.inventory).length === 0) {
      console.log("Vacío");
    } else {
      for (const [item, cantidad] of Object.entries(this.inventory)) {
        console.log(`- ${item}: ${cantidad}`);
      }
    }
  }
}
const luffy = new Player("Luffy", 19);
luffy.addItem("Espada", 2);  
luffy.addItem("Poción", 5);  
luffy.showInventory();
luffy.removeItem("Poción", 3);  
luffy.showInventory();
