//
type NumberDict = { [key: string]: number}

const counters : NumberDict = {}

counters['Likes'] = 100000000;
counters['Comments'] = 250;
counters['Shares'] = 10000;

type Metrices = Record<'Likes' | 'views' | 'shares', number>; // Tight and safer
const mm: Metrices = {Likes : 1, views : 100, shares : 23}

const priceMap = new Map<number, number>();
priceMap.set(Number('Likes'), 1);

type LooseMap = Record<'Likes', number | undefined>
const lm: LooseMap = {};
lm["x"] = undefined;
lm["y"] = 100;