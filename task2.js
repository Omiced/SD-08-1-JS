export class Player {
  name;
  level;
    constructor(name,level) {
      this.name = name;
      this.level = level;
    }
  set setname(name){
    this.name = name;
  }
  get getname(){
    return this.name;
  }
  set setlevel(level){
    this.level = level;
  }
  get getlevel(){
    return this.level;
  }
  
    
}