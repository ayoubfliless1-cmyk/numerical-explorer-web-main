
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { gaussMethod } from '@/lib/math';
import { AlertCircle } from 'lucide-react';

const GaussPage = () => {
  const [size, setSize] = useState(3);
  const [matrixA, setMatrixA] = useState<(number | null)[][]>(Array(3).fill(0).map(() => Array(3).fill(null)));
  const [vectorB, setVectorB] = useState<(number | null)[]>(Array(3).fill(null));
  const [solution, setSolution] = useState<number[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSizeChange = (value: string) => {
    const newSize = parseInt(value, 10);
    setSize(newSize);
    setMatrixA(Array(newSize).fill(0).map(() => Array(newSize).fill(null)));
    setVectorB(Array(newSize).fill(null));
    setSolution(null);
    setError(null);
  };

  const handleMatrixAChange = (e: React.ChangeEvent<HTMLInputElement>, rowIndex: number, colIndex: number) => {
    const newMatrix = [...matrixA];
    const value = e.target.value;
    newMatrix[rowIndex][colIndex] = value === '' ? null : parseFloat(value);
    setMatrixA(newMatrix);
  };

  const handleVectorBChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const newVector = [...vectorB];
    const value = e.target.value;
    newVector[index] = value === '' ? null : parseFloat(value);
    setVectorB(newVector);
  };

  const calculate = () => {
    setError(null);
    setSolution(null);

    const result = gaussMethod(matrixA, vectorB);
    if (result.error) {
      setError(result.error);
    } else {
      setSolution(result.solution);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle>Méthode de Gauss</CardTitle>
          <CardDescription>Résoudre un système d'équations linéaires Ax = b.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <Label>Taille du système (n)</Label>
              <Select onValueChange={handleSizeChange} defaultValue={String(size)}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Taille" />
                </SelectTrigger>
                <SelectContent>
                  {[2, 3, 4, 5].map(n => (
                    <SelectItem key={n} value={String(n)}>{n}x{n}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div>
                <Label className="mb-2 block">Matrice A</Label>
                <div className={`grid gap-2`} style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
                  {matrixA.map((row, i) => (
                    row.map((_, j) => (
                      <Input
                        key={`${i}-${j}`}
                        type="number"
                        placeholder={`A[${i + 1}][${j + 1}]`}
                        value={matrixA[i][j] ?? ''}
                        onChange={(e) => handleMatrixAChange(e, i, j)}
                        className="text-center"
                      />
                    ))
                  ))}
                </div>
              </div>

              <div>
                <Label className="mb-2 block">Vecteur b</Label>
                <div className="grid gap-2" style={{ gridTemplateColumns: '1fr' }}>
                  {vectorB.map((_, i) => (
                    <Input
                      key={i}
                      type="number"
                      placeholder={`b[${i + 1}]`}
                      value={vectorB[i] ?? ''}
                      onChange={(e) => handleVectorBChange(e, i)}
                      className="text-center"
                    />
                  ))}
                </div>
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
                  <p className="font-semibold mb-2">La solution est :</p>
                  <div className="p-4 bg-muted rounded-md">
                    {solution.map((val, i) => (
                      <div key={i} className="flex items-center">
                        <span className="font-mono font-bold mr-2">x<sub>{i + 1}</sub> =</span>
                        <span className="font-mono">{val.toFixed(6)}</span>
                      </div>
                    ))}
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

export default GaussPage;
