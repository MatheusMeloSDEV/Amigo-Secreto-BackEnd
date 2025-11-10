export function drawSecretFriends(participants) {
  // participantes: array de objetos (com nomes)
  const names = participants.map(p => p.name);
  let sorted = [];
  let attempts = 0;
  do {
    // Embaralhar cópia
    let shuffled = [...names].sort(() => Math.random() - 0.5);
    // Garante que ninguém tirou o próprio nome
    if (names.every((n, i) => n !== shuffled[i])) {
      sorted = shuffled;
      break;
    }
    attempts++;
  } while (attempts < 10);

  if (sorted.length === 0) throw new Error("Não foi possível sortear, tente novamente!");

  // Retorna pares: [{nome, sorteado}]
  return names.map((n, i) => ({ name: n, assigned: sorted[i] }));
}
