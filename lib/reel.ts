/* Logika reel murni: tanpa React, tanpa DOM. */
import { RARITIES, type Rarity, type Theme } from "./data";

const CARDS_TO_TRAVEL = 24; // jumlah kartu yang lewat sebelum pemenang
const EDGE_CARDS = 12; // kartu cadangan kiri/kanan agar strip tidak terlihat kosong

export type Card<T> = { id: number; item: T };

export type Reel<T> = {
  cards: Card<T>[];
  at: number; // indeks kartu di bawah marker
  from: number; // indeks awal animasi spin
  nextId: number;
};

/** Undi tier dulu, lalu item acak di tier itu. `avoid` = nama yang tidak boleh keluar. */
export function pickWeighted<T extends Theme>(items: T[], avoid?: string | null): T {
  const pool = items.length > 1 ? items.filter((item) => item.name !== avoid) : items;
  const tiers = [...new Set<Rarity>(pool.map((item) => item.rarity))];

  let roll = Math.random() * tiers.reduce((sum, tier) => sum + RARITIES[tier].weight, 0);
  const tier = tiers.find((t) => (roll -= RARITIES[t].weight) < 0) ?? tiers[tiers.length - 1];

  const group = pool.filter((item) => item.rarity === tier);
  return group[Math.floor(Math.random() * group.length)];
}

const deal = <T extends Theme>(items: T[], length: number, firstId: number): Card<T>[] =>
  Array.from({ length }, (_, i) => ({ id: firstId + i, item: pickWeighted(items) }));

export function createReel<T extends Theme>(items: T[]): Reel<T> {
  const length = EDGE_CARDS * 2 + 1;
  return { cards: deal(items, length, 0), at: EDGE_CARDS, from: EDGE_CARDS, nextId: length };
}

/** Strip baru untuk satu spin. Kartu di bawah marker tetap jadi titik awal. */
export function spinReel<T extends Theme>(reel: Reel<T>, items: T[], winner: T): Reel<T> {
  const drop = Math.max(0, reel.at - EDGE_CARDS); // buang kartu lama di ujung kiri
  const kept = reel.cards.slice(drop);
  const from = reel.at - drop;
  const at = from + CARDS_TO_TRAVEL;

  const added = deal(items, at + 1 + EDGE_CARDS - kept.length, reel.nextId);
  const cards = [...kept, ...added];
  cards[at] = { ...cards[at], item: winner };

  return { cards, from, at, nextId: reel.nextId + added.length };
}
