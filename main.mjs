import { } from 'game/utils';
import { } from 'game/prototypes';
import { } from 'game/constants';
import { } from 'arena/season_beta/capture_the_flag/basic';

export function loop() {

    import { getObjectsByPrototype } from 'game/utils';
    import { Creep, Flag } from 'game/prototypes';

    export function loop() {
        // 1. Get a list of all creeps on the map
        var creeps = getObjectsByPrototype(Creep);

        // 2. Get a list of all flags on the map
        var flags = getObjectsByPrototype(Flag);

        // 3. Command the first creep in the list to move to the first flag
        // [0] accesses the first item in a JavaScript array
        if (creeps.length > 0 && flags.length > 0) {
            creeps[0].moveTo(flags[0]);
        }
    }
