import runDefault from '../../common/runDefault';
import getValue from '../../system/getValue';

const injectArena = () => {
  runDefault(import('../../arena/arena'));
  if (getValue('betaOptIn')) {
    void runDefault(import('../../notepad/setFinder/setFinderButton')); // skipcq: JS-0098
  }
};
const arenaDoJoin = () => {
  runDefault(import('../../arena/arenaDoJoin'));
};
const arenaJoin = () => {
  runDefault(import('../../arena/arenaJoin/arenaJoin'));
};
const completedArenas = () => {
  runDefault(import('../../arena/completedArenas'));
};
const setupMoves = () => {
  runDefault(import('../../arena/arenaSetup/setupMoves'));
};
const storeMoves = () => {
  runDefault(import('../../arena/storeMoves'));
};

const arena = {
  '-': { '-': injectArena },
  dojoin: { '-': arenaDoJoin },
  join: { '-': arenaJoin },
  completed: { '-': completedArenas },
  pickmove: { '-': storeMoves },
  setup: { '-': setupMoves },
};

export default arena;
