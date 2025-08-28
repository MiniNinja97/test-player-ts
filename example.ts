interface firstPlayer {
    name: string;
    health: number;
    attack: number; 
    gather: number;
    eating: number;
}

interface firstEnemy {
    name: string;
    health: number;
    attack: number;
}   

interface berryBush {
    berries: number; 
    berryHealth: number;
}

const player: firstPlayer = {
    name: "Hero",
    health: 100,
    attack: 20,
    gather: 3,
    eating: 1
};

const enemy: firstEnemy = {
    name: "Goblin",
    health: 80,
    attack: 15
};

const bush: berryBush = {
    berries: 5,
    berryHealth: 2
};

const enemyHealth = enemy.health - player.attack;
const playerHealth = player.health - enemy.attack;
const bushBerries = bush.berries - player.gather;
const playerHealthAfterEating = playerHealth + bush.berryHealth;

console.log(`${player.name} attackerar ${enemy.name}`)
console.log(`${enemy.name} har nu ${enemyHealth} HP kvar`)
console.log(`${enemy.name} attackerar tillbaka mot${player.name}`)
console.log(`${player.name} har nu ${playerHealth} HP kvar`)
console.log(`${player.name} har plockat bär från en bärbuske, det finns ${bushBerries} kvar i busken`)
console.log(`${player.name} äter ett bär och får ${bush.berryHealth} HP, ${player.name} har nu ${playerHealthAfterEating} HP`)


