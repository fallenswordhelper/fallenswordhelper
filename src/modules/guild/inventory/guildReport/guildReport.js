import getMembrList from '../../../ajax/getMembrList';
import currentGuildId from '../../../common/currentGuildId';
import jQueryNotPresent from '../../../common/jQueryNotPresent';
import eventHandlers from './eventHandlers';
import prepareChildRows from './prepareChildRows';
import reportHeader from './reportHeader';
import searchUser from './searchUser';

export default async function guildReport() {
  // jQuery
  if (jQueryNotPresent() || !currentGuildId()) {
    return;
  }
  eventHandlers();
  const membrList = getMembrList(false);
  // Both of these skip the rows that searchUser hides
  await searchUser();
  prepareChildRows();
  await membrList;
  reportHeader();
}
