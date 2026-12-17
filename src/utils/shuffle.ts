export interface WordTile {
  id: number;
  text: string;
}

export function shuffleArray<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function buildShuffledWordTiles(words: readonly string[]): WordTile[] {
  const original: WordTile[] = words.map((text, index) => ({
    id: index,
    text,
  }));

  if (original.length < 2) {
    return original;
  }

  let shuffled = shuffleArray(original);
  const isSameOrder = shuffled.every((tile, idx) => tile.text === words[idx]);

  if (isSameOrder) {
    // 必ず元の語順とは異なる配列から開始できるよう隣接要素を入れ替える
    const swapped = [...shuffled];
    let swappedSuccess = false;
    for (let i = 0; i < swapped.length - 1; i += 1) {
      if (swapped[i].text !== swapped[i + 1].text) {
        [swapped[i], swapped[i + 1]] = [swapped[i + 1], swapped[i]];
        swappedSuccess = true;
        break;
      }
    }
    if (!swappedSuccess) {
      [swapped[0], swapped[swapped.length - 1]] = [
        swapped[swapped.length - 1],
        swapped[0],
      ];
    }
    shuffled = swapped;
  }

  return shuffled;
}
