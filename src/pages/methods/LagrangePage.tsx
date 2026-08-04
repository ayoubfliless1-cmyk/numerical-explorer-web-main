
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { lagrangeInterpolation } from '@/lib/math';
import { toast } from '@/hooks/use-toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ChartContainer, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Line, Scatter, Label as RechartsLabel } from "recharts";
import { Trash2 } from 'lucide-react';

interface LagrangeResult {
  y: number | null;
  error: string | null;
}

const LagrangePage = () => {
  const [points, setPoints] = useState([
    { x: '0', y: '1' },
    { x: '1', y: '2.718' },
    { x: '2', y: '7.389' },
  ]);
  const [evalX, setEvalX] = useState('0.5');
  const [result, setResult] = useState<LagrangeResult | null>(null);
  const [chartData, setChartData] = useState<any[]>([]);
  const [pointData, setPointData] = useState<any[]>([]);
  const [evalPoint, setEvalPoint] = useState<{x: number, y: number} | null>(null);

  const handlePointChange = (index: number, field: 'x' | 'y', value: string) => {
    const newPoints = [...points];
    newPoints[index][field] = value;
    setPoints(newPoints);
  };

  const addPoint = () => {
    setPoints([...points, { x: '', y: '' }]);
  };

  const removePoint = (index: number) => {
    const newPoints = points.filter((_, i) => i !== index);
    setPoints(newPoints);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(null);
    setChartData([]);
    setPointData([]);
    setEvalPoint(null);
    
    try {
      if (points.some(p => p.x === '' || p.y === '')) {
        throw new Error("Veuillez remplir tous les champs pour les points.");
      }
      const x_points = points.map(p => parseFloat(p.x));
      const y_points = points.map(p => parseFloat(p.y));
      const x_eval_num = parseFloat(evalX);

      if (points.some(p => isNaN(parseFloat(p.x)) || isNaN(parseFloat(p.y))) || isNaN(x_eval_num)) {
        throw new Error("Veuillez entrer des nombres valides pour tous les points et le point d'évaluation.");
      }
      
      const { polynomial, error } = lagrangeInterpolation(x_points, y_points);

      if (error || !polynomial) {
        toast({ variant: "destructive", title: "Erreur de calcul", description: error });
        setResult({ y: null, error });
        return;
      }
      
      const y_eval = polynomial(x_eval_num);
      setResult({ y: y_eval, error: null });
      setEvalPoint({ x: x_eval_num, y: y_eval });

      toast({ title: "Calcul terminé", description: `La valeur interpolée en x=${x_eval_num} est y=${y_eval.toFixed(6)}` });
      
      const data = [];
      const all_x = [...x_points];
      const start = Math.min(...all_x) - 1;
      const end = Math.max(...all_x) + 1;
      const step = (end - start) / 200;

      for (let x_i = start; x_i <= end; x_i += step) {
        const yValue = polynomial(x_i);
        if(isFinite(yValue)) {
          data.push({ x: x_i, y_poly: yValue });
        }
      }
      setChartData(data);
      setPointData(x_points.map((p, i) => ({x: p, y: y_points[i]})));

    } catch (err: any) {
      toast({ variant: "destructive", title: "Erreur", description: err.message || "Une erreur est survenue." });
      setResult(null);
    }
  };

  const chartConfig = {
    y_poly: { label: "Polynôme P(x)", color: "#8884d8" },
    points: { label: "Points Donnés", color: "#82ca9d" },
    eval: { label: "Point Évalué", color: "red" },
  } satisfies ChartConfig;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle>À propos de l'interpolation de Lagrange</CardTitle></CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>Objectifs</AccordionTrigger>
              <AccordionContent>Construire un polynôme qui passe exactement par un ensemble de points donnés. Ce polynôme est ensuite utilisé pour estimer la valeur de la fonction en d'autres points (interpolation).</AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Méthodologie</AccordionTrigger>
              <AccordionContent>Le polynôme de Lagrange est une somme pondérée de "polynômes de base". Pour chaque point `(xj, yj)`, on construit un polynôme de base `Lj(x)` qui vaut 1 en `xj` et 0 pour tous les autres `xi` (`i != j`). Le polynôme final `P(x)` est la somme de `yj * Lj(x)` sur tous les points.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Avantages</AccordionTrigger>
              <AccordionContent><ul className="list-disc pl-5 space-y-2"><li>Simple à écrire et à comprendre.</li><li>Ne nécessite pas de résoudre un système d'équations.</li><li>Le polynôme est unique pour un ensemble de points donné.</li></ul></AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>Inconvénients</AccordionTrigger>
              <AccordionContent><ul className="list-disc pl-5 space-y-2"><li>Le calcul peut être coûteux si le nombre de points est élevé.</li><li>Ajouter un nouveau point nécessite de recalculer tout le polynôme.</li><li>Peut souffrir du phénomène de Runge (oscillations importantes) aux bords de l'intervalle.</li></ul></AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Interpolation de Lagrange</CardTitle>
          <CardDescription>Construire un polynôme P(x) à partir d'un ensemble de points.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label className="mb-2 block">Points de données (x, y)</Label>
              <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                {points.map((point, index) => (
                  <div key={index} className="grid grid-cols-[auto_1fr_auto_1fr_auto] items-center gap-2">
                    <Label htmlFor={`x-${index}`} className="text-sm">X{index}</Label>
                    <Input id={`x-${index}`} type="number" step="any" value={point.x} onChange={e => handlePointChange(index, 'x', e.target.value)} placeholder="x" />
                    <Label htmlFor={`y-${index}`} className="text-sm">Y{index}</Label>
                    <Input id={`y-${index}`} type="number" step="any" value={point.y} onChange={e => handlePointChange(index, 'y', e.target.value)} placeholder="y" />
                    <Button type="button" variant="ghost" size="icon" onClick={() => removePoint(index)} disabled={points.length <= 2}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
               <Button type="button" onClick={addPoint} className="mt-2">Ajouter un point</Button>
            </div>
             <div className="space-y-2">
              <Label htmlFor="evalX">Point d'évaluation x</Label>
              <Input id="evalX" type="number" step="any" value={evalX} onChange={(e) => setEvalX(e.target.value)} />
            </div>
            <Button type="submit" className="w-full">Calculer et dessiner</Button>
          </form>
        </CardContent>
      </Card>

      {result && (
        <Card>
          <CardHeader><CardTitle>Résultat</CardTitle></CardHeader>
          <CardContent>
            {result.error ? <p className="text-destructive font-semibold">{result.error}</p> :
              <div>
                <p className="text-sm text-muted-foreground">Valeur interpolée P({evalX})</p>
                <p className="text-2xl font-bold">{result.y?.toFixed(6)}</p>
              </div>
            }
          </CardContent>
        </Card>
      )}

      {chartData.length > 0 && (
        <Card>
          <CardHeader><CardTitle>Visualisation Graphique</CardTitle></CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[400px] w-full">
              <LineChart margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="x" type="number" domain={['dataMin', 'dataMax']} tickFormatter={(val) => val.toFixed(1)} />
                <YAxis domain={['auto', 'auto']} />
                <Tooltip content={<ChartTooltipContent />} />
                <Legend />
                <Line data={chartData} type="monotone" dataKey="y_poly" name="Polynôme P(x)" stroke="var(--color-y_poly)" strokeWidth={2} dot={false} />
                <Scatter name="Points Donnés" data={pointData} fill="var(--color-points)" />
                {evalPoint && (
                   <Scatter name="Point Évalué" data={[evalPoint]} fill="var(--color-eval)">
                    <RechartsLabel value={`P(${evalPoint.x}) ≈ ${evalPoint.y.toFixed(4)}`} position="top" fill="hsl(var(--foreground))" />
                   </Scatter>
                )}
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default LagrangePage;
