// type is the API's LogType. Anything not listed here, including types the
// game adds later, goes to Other.
const other = { key: 'other', label: 'Other', types: [] };

export const categories = [
  { key: 'combat', label: 'Combat', types: [6, 10, 28] }, // Bounty, PvP, PvPLadder
  { key: 'arenaFights', label: 'Arena Fights', types: [3] },
  { key: 'arenaRewards', label: 'Arena Rewards', types: [] }, // see categoryOf
  { key: 'trades', label: 'Trades', types: [4, 24, 36, 48] }, // Auction, Marketplace, Trade, AuctionMailbox
  { key: 'buffs', label: 'Buffs', types: [7, 8] }, // Buff, BuffPackage
  { key: 'crafting', label: 'Potions/Inventing', types: [11, 22] }, // Composing, Inventing
  {
    key: 'guild',
    label: 'Guild',
    // Conflict, Group, Leave, MassMessage, RankChange, Recruit, Titan, Mutiny,
    // Structure, Relic, Achievement, Bank, History, Inventory, Merc, Upgrade,
    // RecruitInvite
    types: [16, 17, 18, 19, 20, 21, 35, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46],
  },
  { key: 'messages', label: 'Messages', types: [14, 26, 47] }, // Friend, PlayerMessage, FriendRequest
  {
    key: 'rewards',
    label: 'Rewards',
    // Chest, Container, FragStash, GlobalQuestReward, Loyalty, Medal, Referral,
    // Reward, Shards, StaminaGain, Temple
    types: [9, 12, 13, 15, 23, 25, 29, 30, 31, 33, 34],
  },
  other,
];

const keyByType = new Map(
  categories.flatMap(({ key, types }) => types.map((type) => [type, key])),
);

// Arena rewards have the same type as arena fights, so go by the wording
const isArenaReward = (type, text) =>
  type === 3 && text.startsWith('You obtained the reward of');

export function categoryOf(type, text) {
  if (isArenaReward(type, text)) return 'arenaRewards';
  return keyByType.get(type) ?? other.key;
}
