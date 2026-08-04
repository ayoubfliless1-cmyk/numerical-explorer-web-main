import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { bisectionMethod } from '@/lib/math';
import { toast } from '@/hooks/use-toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ChartContainer, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Line, ReferenceDot, Label as RechartsLabel, ReferenceLine } from "recharts";

interface BisectionResult {
  root: number | null;
  iterations: number;
  error: string | null;
}

const BisectionPage = () => {
  const [funcStr, setFuncStr] = useState('x**3 - x - 2');
  const [a, setA] = useState('1');
  const [b, setB] = useState('2');
  const [tol, setTol] = useState('0.0001');
  const [maxIter, setMaxIter] = useState('100');
  const [result, setResult] = useState<BisectionResult | null>(null);
  const [chartData, setChartData] = useState<any[]>([]);
  const [initialPoints, setInitialPoints] = useState<{ a: number, b: number } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setChartData([]);
    setInitialPoints(null);
    try {
      const aNum = parseFloat(a);
      const bNum = parseFloat(b);
      const tolNum = parseFloat(tol);
      const maxIterNum = parseInt(maxIter, 10);

      if (isNaN(aNum) || isNaN(bNum) || isNaN(tolNum) || isNaN(maxIterNum)) {
        throw new Error('Veuillez entrer des nombres valides.');
      }
      setInitialPoints({ a: aNum, b: bNum });
      
      const res = bisectionMethod(funcStr, aNum, bNum, tolNum, maxIterNum);
      setResult(res);
      if (res.error) {
         toast({
          variant: "destructive",
          title: "Erreur de calcul",
          description: res.error,
        });
      } else {
        toast({
          title: "Calcul terminé",
          description: `Racine trouvée avec succès en ${res.iterations} itérations.`,
        });
        if (res.root !== null) {
          try {
            const f = new Function('x', `return ${funcStr}`) as (x: number) => number;
            const data = [];
            const start = Math.min(aNum, bNum) - 1;
            const end = Math.max(aNum, bNum) + 1;
            const step = (end - start) / 200;

            for (let x = start; x <= end; x += step) {
              const yValue = f(x);
              if (typeof yValue === 'number' && isFinite(yValue)) {
                data.push({ x: parseFloat(x.toFixed(4)), y: yValue });
              }
            }
            setChartData(data);
          } catch (chartError) {
            console.error("Error generating chart data:", chartError);
            toast({
              variant: "destructive",
              title: "Erreur Graphique",
              description: "Impossible de générer le graphique pour la fonction fournie.",
            });
          }
        }
      }
    } catch (err: any) {
       toast({
        variant: "destructive",
        title: "Erreur",
        description: err.message || "Une erreur est survenue.",
      });
      setResult(null);
    }
  };

  const chartConfig = {
    y: {
      label: "f(x)",
      color: "hsl(var(--chart-1))",
    },
    a: {
      label: "Borne a",
      color: "hsl(var(--chart-2))",
    },
    b: {
      label: "Borne b",
      color: "hsl(var(--chart-3))",
    },
  } satisfies ChartConfig;

  return (
    <div className="space-y-6">
       <Card>
        <CardHeader>
          <CardTitle>À propos de la méthode de la bissection</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>Objectifs</AccordionTrigger>
              <AccordionContent>
                {"L'objectif principal de la méthode de la bissection est de trouver une racine (ou un zéro) d'une fonction continue sur un intervalle fermé `[a, b]`, à condition que la fonction ait des valeurs de signes opposés aux extrémités de cet intervalle, c'est-à-dire `f(a) * f(b) < 0`."}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Méthodologie</AccordionTrigger>
              <AccordionContent>
                {"La méthode fonctionne en divisant itérativement l'intervalle en deux. À chaque étape, elle calcule le point médian `c = (a + b) / 2` et évalue `f(c)`. La racine est alors recherchée dans le sous-intervalle où le changement de signe se produit : `[a, c]` si `f(a) * f(c) < 0`, ou `[c, b]` si `f(c) * f(b) < 0`. Ce processus se répète jusqu'à ce que la largeur de l'intervalle soit inférieure à une tolérance spécifiée."}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Avantages</AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Convergence garantie :</strong> {"Si les conditions initiales (`f(a) * f(b) < 0`) sont remplies, la méthode est garantie de converger vers une racine."}</li>
                  <li><strong>Simplicité :</strong> {"L'algorithme est simple à comprendre et à implémenter."}</li>
                  <li><strong>Robustesse :</strong> {"Elle ne nécessite pas d'informations sur la dérivée de la fonction."}</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>Inconvénients</AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Convergence lente :</strong> {"La convergence est linéaire et peut être beaucoup plus lente que d'autres méthodes comme celle de Newton."}</li>
                  <li><strong>Condition stricte :</strong> {"Elle exige que `f(a)` et `f(b)` aient des signes opposés, ce qui n'est pas toujours facile à vérifier."}</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Méthode de la bissection</CardTitle>
          <CardDescription>
            {"Trouver la racine d'une équation f(x) = 0 dans un intervalle [a, b]."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2 col-span-1 md:col-span-2">
              <Label htmlFor="function">Fonction f(x)</Label>
              <Input id="function" value={funcStr} onChange={(e) => setFuncStr(e.target.value)} placeholder="Ex: x**3 - x - 2" />
               <p className="text-xs text-muted-foreground">{"Utilisez la syntaxe JavaScript. `**` pour la puissance."}</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="a">Borne inférieure (a)</Label>
              <Input id="a" type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="b">Borne supérieure (b)</Label>
              <Input id="b" type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tolerance">Tolérance</Label>
              <Input id="tolerance" type="number" step="any" value={tol} onChange={(e) => setTol(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="max-iter">Itérations max</Label>
              <Input id="max-iter" type="number" value={maxIter} onChange={(e) => setMaxIter(e.target.value)} />
            </div>
            <div className="col-span-1 md:col-span-2">
              <Button type="submit" className="w-full">Calculer la racine</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {result && (
        <Card>
          <CardHeader>
            <CardTitle>Résultat</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {result.error ? (
              <p className="text-destructive font-semibold">{result.error}</p>
            ) : (
              <>
                <div>
                  <p className="text-sm text-muted-foreground">Racine approximative</p>
                  <p className="text-2xl font-bold">{result.root?.toFixed(6)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Nombre d'itérations</p>
                  <p className="text-2xl font-bold">{result.iterations}</p>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      )}

      {result && !result.error && chartData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Visualisation Graphique</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[400px] w-full">
              <LineChart data={chartData} margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="x" type="number" domain={['dataMin', 'dataMax']} allowDuplicatedCategory={false} tickFormatter={(val) => val.toFixed(1)} />
                <YAxis domain={['auto', 'auto']} />
                <Tooltip content={<ChartTooltipContent />} />
                <Legend />
                <Line type="monotone" dataKey="y" name="f(x)" stroke="var(--color-y)" strokeWidth={2} dot={false} />
                {initialPoints && (
                  <>
                    <ReferenceLine x={initialPoints.a} stroke="var(--color-a)" strokeDasharray="3 3">
                      <RechartsLabel value={`a = ${initialPoints.a}`} position="top" fill="hsl(var(--foreground))" />
                    </ReferenceLine>
                    <ReferenceLine x={initialPoints.b} stroke="var(--color-b)" strokeDasharray="3 3">
                      <RechartsLabel value={`b = ${initialPoints.b}`} position="top" fill="hsl(var(--foreground))" />
                    </ReferenceLine>
                  </>
                )}
                {result.root !== null && (
                  <ReferenceDot x={result.root} y={0} r={5} fill="red" stroke="white">
                    <RechartsLabel value={`Racine ≈ ${result.root.toFixed(4)}`} position="top" fill="hsl(var(--foreground))" />
                  </ReferenceDot>
                )}
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default BisectionPage;
