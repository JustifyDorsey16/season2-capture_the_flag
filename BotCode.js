import { getObjectsByPrototype, getTicks } from 'game/utils';
import { Creep, Source, StructureSpawn } from 'game/prototypes';
import { ATTACK, MOVE, WORK, CARRY, ERR_NOT_IN_RANGE } from 'game/constants';

export function loop() {
    const mySpawn = getObjectsByPrototype(StructureSpawn).find(s => s.my);
    const myCreeps = getObjectsByPrototype(Creep).filter(c => c.my);
    const enemies = getObjectsByPrototype(Creep).filter(c => !c.my);


    if (myCreeps.length < 3) {
        mySpawn.spawnCreep([WORK, CARRY, MOVE, ATTACK]);
    }


    for (const creep of myCreeps) {
        if (enemies.length > 0) {

            defendSpawn(creep, enemies[0]);
        } else {
            gatherEnergy(creep, mySpawn);
        }
    }
}

function gatherEnergy(creep, spawn) {
    if (creep.store.getFreeCapacity() > 0) {
        const source = getObjectsByPrototype(Source)[0];
        if (creep.harvest(source) === ERR_NOT_IN_RANGE) {
            creep.moveTo(source);
        }
    } else {
        if (creep.transfer(spawn, "energy") === ERR_NOT_IN_RANGE) {
            creep.moveTo(spawn);
        }
    }
}

function defendSpawn(creep, target) {
    if (creep.attack(target) === ERR_NOT_IN_RANGE) {
        creep.moveTo(target);
    }
}