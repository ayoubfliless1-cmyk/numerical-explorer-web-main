
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";

const Index = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full">
        <Card className="w-full max-w-2xl">
            <CardHeader className="text-center">
                <h1 className="text-3xl font-bold tracking-tight">
                    Site Éducatif de Méthodes Numériques
                </h1>
                <p className="text-muted-foreground pt-2">
                    Bienvenue sur cet outil interactif pour explorer et comprendre les méthodes numériques.
                </p>
            </CardHeader>
            <CardContent className="flex flex-col items-center text-center space-y-4">
                 <Lightbulb className="w-16 h-16 text-yellow-400" />
                <p>
                    Utilisez le menu sur la gauche pour naviguer entre les chapitres et sélectionner une méthode à expérimenter.
                </p>
                <p className="text-sm text-muted-foreground">
                    Ce projet est conçu pour vous aider à visualiser le fonctionnement des algorithmes vus en cours.
                </p>
            </CardContent>
        </Card>
    </div>
  );
};

export default Index;
