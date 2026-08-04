
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { newtonSystemMethod } from '@/lib/math';
import { AlertCircle } from 'lucide-react';

const NewtonSystemPage = () => {
  const [funcStrs, setFuncStrs] = useState<[string, string]>(['x**2 + y**2 - 4', 'x*y - 1']);
  const [jacobianStrs, setJacobianStrs] = useState<[[string, string], [string, string]]>([
    ['2*x', '2*y'],
    ['y', 'x'],
  ]);
  const [initialGuesses, setInitialGuesses] = useState<[string, string]>(['1', '2']);
  const [tol, setTol] = useState('1e-6');
  const [maxIter, setMaxIter] = useState('50');
  const [solution, setSolution] = useState<number[] | null>(null);
  const [iterations, setIterations] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleFuncChange = (e: React.ChangeEvent<HTMLInputElement>, index: 0 | 1) => {
    const newFuncs: [string, string] = [...funcStrs];
    newFuncs[index] = e.target.value;
    setFuncStrs(newFuncs);
  };

  const handleJacobianChange = (e: React.ChangeEvent<HTMLInputElement>, i: 0 | 1, j: 0 | 1) => {
    const newJacobian: [[string, string], [string, string]] = [
        [...jacobianStrs[0]],
        [...jacobianStrs[1]],
    ];
    newJacobian[i][j] = e.target.value;
    setJacobianStrs(newJacobian);
  };

  const handleInitialGuessChange = (e: React.ChangeEvent<HTMLInputElement>, index: 0 | 1) => {
    const newGuesses: [string, string] = [...initialGuesses];
    newGuesses[index] = e.target.value;
    setInitialGuesses(newGuesses);
  };

  const calculate = () => {
    setError(null);
    setSolution(null);
    setIterations(0);

    const parsedInitialGuesses: [number, number] = [parseFloat(initialGuesses[0]), parseFloat(initialGuesses[1])];
    const parsedTol = parseFloat(tol);
    const parsedMaxIter = parseInt(maxIter, 10);

    if (isNaN(parsedInitialGuesses[0]) || isNaN(parsedInitialGuesses[1]) || isNaN(parsedTol) || isNaN(parsedMaxIter)) {
      setError("Veuillez entrer des valeurs numériques valides pour les paramètres.");
      return;
    }
    
    const result = newtonSystemMethod(funcStrs, jacobianStrs, parsedInitialGuesses, parsedTol, parsedMaxIter);

    if (result.error) {
      setError(result.error);
    } else {
      setSolution(result.solution);
    }
    setIterations(result.iterations);
  };

  return (
    <div className="container mx-auto p-4">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle>Méthode de Newton pour Systèmes Non Linéaires</CardTitle>
          <CardDescription>Résoudre un système de 2 équations non linéaires F(X) = 0.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="f1">Fonction f1(x, y)</Label>
                    <Input id="f1" value={funcStrs[0]} onChange={(e) => handleFuncChange(e, 0)} placeholder="ex: x**2 + y**2 - 4"/>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="f2">Fonction f2(x, y)</Label>
                    <Input id="f2" value={funcStrs[1]} onChange={(e) => handleFuncChange(e, 1)} placeholder="ex: x*y - 1"/>
                </div>
            </div>

            <div>
                <Label>Matrice Jacobienne J(x, y)</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                    <Input value={jacobianStrs[0][0]} onChange={(e) => handleJacobianChange(e, 0, 0)} placeholder="∂f1/∂x" />
                    <Input value={jacobianStrs[0][1]} onChange={(e) => handleJacobianChange(e, 0, 1)} placeholder="∂f1/∂y" />
                    <Input value={jacobianStrs[1][0]} onChange={(e) => handleJacobianChange(e, 1, 0)} placeholder="∂f2/∂x" />
                    <Input value={jacobianStrs[1][1]} onChange={(e) => handleJacobianChange(e, 1, 1)} placeholder="∂f2/∂y" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Valeurs initiales</Label>
                <div className="flex gap-2">
                    <Input value={initialGuesses[0]} onChange={(e) => handleInitialGuessChange(e, 0)} placeholder="x0"/>
                    <Input value={initialGuesses[1]} onChange={(e) => handleInitialGuessChange(e, 1)} placeholder="y0"/>
                </div>
              </div>
              <div className="space-y-2">
                 <Label htmlFor="tol">Tolérance</Label>
                 <Input id="tol" value={tol} onChange={(e) => setTol(e.target.value)} />
              </div>
              <div className="space-y-2">
                 <Label htmlFor="maxIter">Itérations Max</Label>
                 <Input id="maxIter" value={maxIter} onChange={(e) => setMaxIter(e.target.value)} />
              </div>
            </div>

            <Button onClick={calculate} className="w-full">Calculer</Button>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Erreur</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {solution && (
              <Card>
                <CardHeader>
                  <CardTitle>Résultat</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Convergence atteinte en {iterations} itérations.</p>
                  <p className="font-semibold mb-2">La solution est :</p>
                  <div className="p-4 bg-muted rounded-md font-mono">
                    <p>x = {solution[0].toFixed(6)}</p>
                    <p>y = {solution[1].toFixed(6)}</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default NewtonSystemPage;
