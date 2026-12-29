import { writable } from 'svelte/store';

// { id } of the combat set last put on by hotkey. An object, so using the same
// set twice still notifies
const hotkeySet = writable(null);

export default hotkeySet;
