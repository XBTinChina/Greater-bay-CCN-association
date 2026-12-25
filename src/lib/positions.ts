import { getCollection, type CollectionEntry } from 'astro:content';
import { ymd } from './events';
import { POSITION_TYPE_LABELS, UTC_OFFSET } from './taxonomy';

export type PositionEntry = CollectionEntry<'positions'>;

export function positionLabels(p: PositionEntry): string {
  return p.data.type.map((type) => POSITION_TYPE_LABELS[type]).join(' · ');
}

/** A lab can keep an announcement visible after its application deadline. */
export async function listedPositions(now = new Date()) {
  const hasPassed = (date?: Date) =>
    date !== undefined && new Date(`${ymd(date)}T23:59:59.999${UTC_OFFSET}`) < now;
  const positions = await getCollection('positions', ({ data }) =>
    !data.draft && !hasPassed(data.expires ?? data.deadline),
  );
  return positions
    .sort((a, b) => {
      const da = a.data.deadline?.getTime() ?? Number.POSITIVE_INFINITY;
      const db = b.data.deadline?.getTime() ?? Number.POSITIVE_INFINITY;
      return da - db || b.data.posted.getTime() - a.data.posted.getTime();
    })
    .map((p) => ({ p, isOpen: !hasPassed(p.data.deadline) }));
}
