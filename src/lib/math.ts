export const bisectionMethod = (
  funcStr: string,
  a: number,
  b: number,
  tol: number,
  maxIter: number
) => {
  let f: (x: number) => number;
  try {
    f = new Function('x', `return ${funcStr}`) as (x: number) => number;
    // Test the function
    f(1);
  } catch (e) {
    return { root: null, iterations: 0, error: "La fonction entrée est invalide." };
  }

  let fa = f(a);
  let fb = f(b);

  if (fa * fb >= 0) {
    return { root: null, iterations: 0, error: "La fonction doit avoir des signes opposés aux bornes a et b (f(a) * f(b) < 0)." };
  }

  let iterations = 0;
  let c = a;

  while ((b - a) / 2 > tol && iterations < maxIter) {
    c = (a + b) / 2;
    let fc = f(c);

    if (fc === 0) {
      break;
    }

    if (fa * fc < 0) {
      b = c;
      fb = fc;
    } else {
      a = c;
      fa = fc;
    }
    iterations++;
  }
  
  if (iterations >= maxIter) {
      return { root: c, iterations, error: "Le nombre maximum d'itérations a été atteint." };
  }

  return { root: c, iterations, error: null };
};

export const regulaFalsiMethod = (
  funcStr: string,
  a: number,
  b: number,
  tol: number,
  maxIter: number
) => {
  let f: (x: number) => number;
  try {
    f = new Function('x', `return ${funcStr}`) as (x: number) => number;
    f(1);
  } catch (e) {
    return { root: null, iterations: 0, error: "La fonction entrée est invalide." };
  }

  let fa = f(a);
  let fb = f(b);

  if (fa * fb >= 0) {
    return { root: null, iterations: 0, error: "La fonction doit avoir des signes opposés aux bornes a et b (f(a) * f(b) < 0)." };
  }

  let iterations = 0;
  let c = a;

  for (iterations = 0; iterations < maxIter; iterations++) {
    if (fb - fa === 0) {
      return { root: null, iterations, error: "Division par zéro (f(b) - f(a) = 0)." };
    }
    c = (a * fb - b * fa) / (fb - fa);
    let fc = f(c);

    if (Math.abs(fc) < tol) {
      return { root: c, iterations, error: null };
    }

    if (fa * fc < 0) {
      b = c;
      fb = fc;
    } else {
      a = c;
      fa = fc;
    }
  }

  return { root: c, iterations, error: "Le nombre maximum d'itérations a été atteint." };
};

export const secantMethod = (
  funcStr: string,
  x0: number,
  x1: number,
  tol: number,
  maxIter: number
) => {
  let f: (x: number) => number;
  try {
    f = new Function('x', `return ${funcStr}`) as (x: number) => number;
    f(1);
  } catch (e) {
    return { root: null, iterations: 0, error: "La fonction entrée est invalide." };
  }

  let iterations = 0;
  
  while (iterations < maxIter) {
    const f0 = f(x0);
    const f1 = f(x1);

    if (Math.abs(f1) < tol) {
        return { root: x1, iterations, error: null };
    }

    if (f1 - f0 === 0) {
        return { root: null, iterations, error: "Division par zéro (f(x1) - f(x0) = 0)." };
    }
    
    const x2 = x1 - f1 * (x1 - x0) / (f1 - f0);
    
    if (Math.abs(x2 - x1) < tol) {
        return { root: x2, iterations, error: null };
    }

    x0 = x1;
    x1 = x2;
    iterations++;
  }

  return { root: x1, iterations, error: "Le nombre maximum d'itérations a été atteint." };
};

export const newtonMethod = (
  funcStr: string,
  derivStr: string,
  x0: number,
  tol: number,
  maxIter: number
) => {
  let f: (x: number) => number;
  let df: (x: number) => number;
  try {
    f = new Function('x', `return ${funcStr}`) as (x: number) => number;
    f(1);
  } catch (e) {
    return { root: null, iterations: 0, error: "La fonction f(x) est invalide." };
  }

  try {
    df = new Function('x', `return ${derivStr}`) as (x: number) => number;
    df(1);
  } catch (e) {
    return { root: null, iterations: 0, error: "La fonction dérivée f'(x) est invalide." };
  }

  let iterations = 0;
  let x1 = x0;

  while (iterations < maxIter) {
    const fx = f(x1);
    const dfx = df(x1);

    if (Math.abs(dfx) < 1e-12) { // Near-zero check for derivative
      return { root: null, iterations, error: "La dérivée est proche de zéro. La méthode de Newton ne peut pas continuer." };
    }

    const x_next = x1 - fx / dfx;
    
    if (Math.abs(x_next - x1) < tol) {
      return { root: x_next, iterations, error: null };
    }

    x1 = x_next;
    iterations++;
  }

  return { root: x1, iterations, error: "Le nombre maximum d'itérations a été atteint." };
};

export const lagrangeInterpolation = (
  x_points: number[],
  y_points: number[]
) => {
  if (x_points.length !== y_points.length) {
    return { polynomial: null, error: "Les listes de points x et y doivent avoir la même taille." };
  }
  if (x_points.length === 0) {
    return { polynomial: null, error: "Les listes de points ne peuvent pas être vides." };
  }
  const unique_x = new Set(x_points);
  if (unique_x.size !== x_points.length) {
      return { polynomial: null, error: "Les points x doivent être uniques." };
  }

  const n = x_points.length;

  const polynomial = (x: number): number => {
    let result = 0;
    for (let j = 0; j < n; j++) {
      let term = y_points[j];
      for (let i = 0; i < n; i++) {
        if (i !== j) {
          term *= (x - x_points[i]) / (x_points[j] - x_points[i]);
        }
      }
      result += term;
    }
    return result;
  };
  
  return { polynomial, error: null };
};

const vectorNorm = (v: number[]) => {
  return Math.sqrt(v.reduce((acc, val) => acc + val * val, 0));
};

export const newtonSystemMethod = (
  funcStrs: [string, string],
  jacobianStrs: [[string, string], [string, string]],
  initialGuesses: [number, number],
  tol: number,
  maxIter: number
) => {
  let F: ((x: number, y: number) => number)[] = [];
  const J_funcs: ((x: number, y: number) => number)[][] = [[], []];

  try {
    // Compiler les fonctions F
    for (const funcStr of funcStrs) {
      const f = new Function('x', 'y', `return ${funcStr}`) as (x: number, y: number) => number;
      f(1, 1); // Tester la fonction
      F.push(f);
    }

    // Compiler les fonctions de la Jacobienne J
    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 2; j++) {
        const jacobianFuncStr = jacobianStrs[i][j];
        const df = new Function('x', 'y', `return ${jacobianFuncStr}`) as (x: number, y: number) => number;
        df(1, 1); // Tester la fonction
        J_funcs[i][j] = df;
      }
    }
  } catch (e) {
    if (e instanceof Error) {
        return { solution: null, iterations: 0, error: `Fonction invalide : ${e.message}` };
    }
    return { solution: null, iterations: 0, error: "Une des fonctions entrées est invalide." };
  }
  
  let Xk = [...initialGuesses];
  let iterations = 0;

  while (iterations < maxIter) {
    const [x, y] = Xk;

    const F_Xk = F.map(f => f(x, y));
    const J_Xk = J_funcs.map(row => row.map(df => df(x, y)));
    
    const neg_F_Xk = F_Xk.map(val => -val);
    const gaussResult = gaussMethod(J_Xk, neg_F_Xk);

    if (gaussResult.error) {
      return { solution: null, iterations, error: `Erreur de la méthode de Gauss à l'itération ${iterations + 1}: ${gaussResult.error}` };
    }
    
    const dX = gaussResult.solution!;
    const Xk_next = Xk.map((val, i) => val + dX[i]);

    if (vectorNorm(dX) < tol) {
      return { solution: Xk_next, iterations: iterations + 1, error: null };
    }

    Xk = Xk_next;
    iterations++;
  }

  return { solution: Xk, iterations, error: "Le nombre maximum d'itérations a été atteint." };
};

export const gaussMethod = (
  A_input: (number | null)[][],
  b_input: (number | null)[]
) => {
  // Validate and convert inputs
  if (A_input.flat().some(val => val === null) || b_input.some(val => val === null)) {
    return { solution: null, error: "Toutes les valeurs de la matrice A et du vecteur b doivent être remplies." };
  }

  const A = A_input as number[][];
  const b = b_input as number[];
  const n = b.length;

  if (A.length !== n || A.some(row => row.length !== n)) {
    return { solution: null, error: "La matrice A doit être une matrice carrée de taille n x n." };
  }

  // Create augmented matrix as a copy
  const augMatrix: number[][] = A.map((row, i) => [...row, b[i]]);

  // Forward elimination with partial pivoting
  for (let i = 0; i < n; i++) {
    // Find pivot
    let maxRow = i;
    for (let k = i + 1; k < n; k++) {
      if (Math.abs(augMatrix[k][i]) > Math.abs(augMatrix[maxRow][i])) {
        maxRow = k;
      }
    }
    // Swap rows
    [augMatrix[i], augMatrix[maxRow]] = [augMatrix[maxRow], augMatrix[i]];

    // Check for singular or near-singular matrix
    if (Math.abs(augMatrix[i][i]) < 1e-12) {
      return { solution: null, error: "La matrice est singulière ou presque singulière. Le système n'a pas de solution unique." };
    }

    // Make all rows below this one 0 in current column
    for (let k = i + 1; k < n; k++) {
      const factor = augMatrix[k][i] / augMatrix[i][i];
      if (!isFinite(factor)) {
        return { solution: null, error: "Division par zéro rencontrée lors de l'élimination." };
      }
      for (let j = i; j < n + 1; j++) {
        augMatrix[k][j] -= factor * augMatrix[i][j];
      }
    }
  }

  // Back substitution
  const x: number[] = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = 0;
    for (let j = i + 1; j < n; j++) {
      sum += augMatrix[i][j] * x[j];
    }
    if (Math.abs(augMatrix[i][i]) < 1e-12) {
        return { solution: null, error: "Division par zéro pendant la substitution arrière." };
    }
    x[i] = (augMatrix[i][n] - sum) / augMatrix[i][i];
  }

  return { solution: x, error: null };
};
