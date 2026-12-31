// Where the app finds its store: the open account, or this browser when there is no account. Decided once, before the rooms open.
import { now } from './session.js';
const M = now() ? await import('./local-account.js') : await import('./local-guest.js');
export const { use, pic, wipe } = M, pack = M.pack, packed = M.packed, check = M.check, unpack = M.unpack;
