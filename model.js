
function distance(a, b) {
  if (
    !Array.isArray(a) ||
    !Array.isArray(b) ||
    a.length !== 10 ||
    b.length !== 10
  ) {
    throw new Error("Les vecteurs doivent contenir exactement 10 nombres.");
  }

  let sum = 0;

  for (let i = 0; i < 10; i++) {
    sum += (a[i] - b[i]) ** 2;
  }

  return Math.sqrt(sum);
}

function classify(samples, v, k, maxDistance) {
  if (!Array.isArray(samples)) {
    throw new Error("samples doit être un tableau.");
  }

  if (!Number.isInteger(k) || k <= 0) {
    throw new Error("k doit être un entier strictement positif.");
  }

  if (samples.length < k) {
    throw new Error("Nombre d'exemples insuffisant pour k voisins.");
  }

  if (!Array.isArray(v) || v.length !== 10) {
    throw new Error("v doit contenir exactement 10 nombres.");
  }

  const neighbors = samples.map(sample => ({
    label: sample.label,
    d: distance(sample.v, v)
  }));

  neighbors.sort((a, b) => a.d - b.d);

  const nearest = neighbors.slice(0, k);
  const votes = [0, 0, 0];

  for (const neighbor of nearest) {
    if (
      !Number.isInteger(neighbor.label) ||
      neighbor.label < 0 ||
      neighbor.label > 2
    ) {
      throw new Error("Chaque label doit valoir 0, 1 ou 2.");
    }

    votes[neighbor.label]++;
  }

  const d = nearest[0].d;
  let label = -1;

  for (let i = 0; i < 3; i++) {
    if (votes[i] > k / 2) {
      label = i;
      break;
    }
  }

  if (d > maxDistance) {
    label = -1;
  }

  return {
    label,
    votes,
    d
  };
}
