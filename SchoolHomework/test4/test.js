const { Npc, Enemy, UsingItem, EquipItem, GameObj, BasicItem } = require('my-homework-4-wenhz');

let obj = new GameObj("战士");
let npc = new Npc("1号", "战士");
obj.move();
npc.talk();

let enemy = new Enemy("1号", 100);
enemy.move();
enemy.attack();

let basic = new BasicItem("血包");
basic.discard();
let using = new UsingItem("消耗物品", 5);
using.use();

let equip = new EquipItem("剑", 100);
equip.discard();
equip.equip();  