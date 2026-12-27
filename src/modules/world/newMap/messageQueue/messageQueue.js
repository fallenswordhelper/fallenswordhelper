import { mount } from 'svelte';
import getElementById from '../../../common/getElementById';
import getValue from '../../../system/getValue';
import MessageQueue from './MessageQueue.svelte';

export default function messageQueue() {
  if (!getValue('messageStack')) return;
  const target = getElementById('messageCenter');
  if (target) mount(MessageQueue, { target });
}
