// 父类
function BasicItem(name) {
  this.name = name;
}

BasicItem.prototype.discard = function () {
  console.log(`${this.name} 被丢弃了`);
};

// 子类
function UsingItem(name, consume) {
  BasicItem.call(this, name);
  this.name = name;
  this.consume = consume;
}

UsingItem.prototype = Object.create(BasicItem.prototype);
UsingItem.prototype.use = function () {
  console.log(`使用了 ${this.consume} 个：${this.name}`);
};

function EquipItem(name, naijiu) {
  BasicItem.call(this, name);
  this.name = name;
  this.naijiu = naijiu;
}

EquipItem.prototype = Object.create(BasicItem.prototype);
EquipItem.prototype.equip = function () {
  console.log(`装备了 ${this.name}，这件装备还有：${this.naijiu} 点耐久`);
};

module.exports = { BasicItem, UsingItem, EquipItem };
