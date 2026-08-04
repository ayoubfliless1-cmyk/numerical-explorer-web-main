import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { secantMethod } from '@/lib/math';
import { toast } from '@/hooks/use-toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ChartContainer, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Line, ReferenceDot, Label as RechartsLabel, ReferenceLine } from "recharts";

interface MethodResult {
  root: number | null;
  iterations: number;
  error: string | null;
}

const SecantPage = () => {
  const [funcStr, setFuncStr] = useState('x**3 - x - 2');
  const [x0, setX0] = useState('1');
  const [x1, setX1] = useState('2');
  const [tol, setTol] = useState('0.0001');
  const [maxIter, setMaxIter] = useState('100');
  const [result, setResult] = useState<MethodResult | null>(null);
  const [chartData, setChartData] = useState<any[]>([]);
  const [initialPoints, setInitialPoints] = useState<{ x0: number, x1: number } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setChartData([]);
    setInitialPoints(null);
    try {
      const x0Num = parseFloat(x0);
      const x1Num = parseFloat(x1);
      const tolNum = parseFloat(tol);
      const maxIterNum = parseInt(maxIter, 10);

      if (isNaN(x0Num) || isNaN(x1Num) || isNaN(tolNum) || isNaN(maxIterNum)) {
        throw new Error('Veuillez entrer des nombres valides.');
      }
      setInitialPoints({ x0: x0Num, x1: x1Num });
      
      const res = secantMethod(funcStr, x0Num, x1Num, tolNum, maxIterNum);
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
            const start = Math.min(x0Num, x1Num, res.root) - 2;
            const end = Math.max(x0Num, x1Num, res.root) + 2;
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
    x0: {
      label: "Point x0",
      color: "hsl(var(--chart-2))",
    },
    x1: {
      label: "Point x1",
      color: "hsl(var(--chart-3))",
    },
  } satisfies ChartConfig;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>À propos de la méthode de la sécante</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>Objectifs</AccordionTrigger>
              <AccordionContent>
                {"L'objectif est de trouver une racine en utilisant une succession d'approximations basées sur des lignes sécantes, sans avoir besoin d'encadrer la racine."}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Méthodologie</AccordionTrigger>
              <AccordionContent>
                {"Similaire à la méthode de Regula Falsi, elle utilise une ligne sécante pour approximer la racine. Cependant, au lieu de s'assurer que la racine reste encadrée, elle utilise simplement les deux dernières approximations, `x_k` et `x_{k-1}`, pour calculer la suivante, `x_{k+1}`. C'est une approximation de la méthode de Newton où la dérivée est remplacée par une différence finie."}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Avantages</AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Pas de dérivée :</strong> {"Contrairement à la méthode de Newton, elle ne nécessite pas le calcul de la dérivée de la fonction."}</li>
                  <li><strong>Convergence rapide :</strong> {"Sa vitesse de convergence (ordre d'environ 1.618) est super-linéaire, plus rapide que la bissection mais plus lente que Newton."}</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>Inconvénients</AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Convergence non garantie :</strong> {"La méthode peut diverger si les points initiaux sont mal choisis ou si la fonction se comporte mal."}</li>
                  <li><strong>Nécessite deux points initiaux :</strong> {"Il faut fournir deux estimations de départ proches de la racine."}</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Méthode de la sécante</CardTitle>
          <CardDescription>
            Trouver la racine d'une équation en utilisant deux points initiaux x0 et x1.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2 col-span-1 md:col-span-2">
              <Label htmlFor="function">Fonction f(x)</Label>
              <Input id="function" value={funcStr} onChange={(e) => setFuncStr(e.target.value)} placeholder="Ex: x**3 - x - 2" />
               <p className="text-xs text-muted-foreground">Utilisez la syntaxe JavaScript. `**` pour la puissance.</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="x0">Point initial (x0)</Label>
              <Input id="x0" type="number" step="any" value={x0} onChange={(e) => setX0(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="x1">Point initial (x1)</Label>
              <Input id="x1" type="number" step="any" value={x1} onChange={(e) => setX1(e.target.value)} />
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
                    <ReferenceLine x={initialPoints.x0} stroke="var(--color-x0)" strokeDasharray="3 3">
                      <RechartsLabel value={`x0 = ${initialPoints.x0}`} position="top" fill="hsl(var(--foreground))" />
                    </ReferenceLine>
                    <ReferenceLine x={initialPoints.x1} stroke="var(--color-x1)" strokeDasharray="3 3">
                      <RechartsLabel value={`x1 = ${initialPoints.x1}`} position="top" fill="hsl(var(--foreground))" />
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

export default SecantPage;
