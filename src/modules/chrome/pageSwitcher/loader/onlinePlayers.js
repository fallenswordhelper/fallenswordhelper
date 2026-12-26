import runDefault from '../../../common/runDefault';

export default function onlinePlayers() {
  // skipcq: JS-0098
  void runDefault(
    import('../../../notepad/onlinePlayers/mountOnlinePlayers.svelte'),
  );
}
