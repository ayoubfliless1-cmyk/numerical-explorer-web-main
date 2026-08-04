
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Calculator, Variable } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const chapters = [
  {
    title: 'Équations non linéaires',
    methods: [
      { name: 'Méthode de la bissection', path: '/methods/bisection' },
      { name: 'Méthode de Regula Falsi', path: '/methods/regula-falsi' },
      { name: 'Méthode de la sécante', path: '/methods/secant' },
      { name: 'Méthode de Newton', path: '/methods/newton' },
    ],
  },
  {
    title: 'Systèmes d’équations linéaires',
    methods: [{ name: 'Méthode de Gauss', path: '/methods/gauss' }],
  },
  {
    title: 'Systèmes d’équations non linéaires',
    methods: [{ name: 'Méthode de Newton', path: '/methods/newton-system' }],
  },
  {
    title: 'Interpolation polynomiale',
    methods: [{ name: 'Lagrange', path: '/methods/lagrange' }],
  },
];

export function AppSidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 flex-shrink-0 border-r bg-white dark:bg-gray-950 dark:border-gray-800 flex flex-col">
      <div className="p-4 border-b dark:border-gray-800">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg">
          <Calculator className="h-6 w-6 text-primary" />
          <span>Méthodes Numériques</span>
        </Link>
      </div>
      <nav className="flex-1 overflow-y-auto p-2">
        <Accordion type="multiple" defaultValue={['Équations non linéaires']} className="w-full">
          {chapters.map((chapter) => (
            <AccordionItem value={chapter.title} key={chapter.title}>
              <AccordionTrigger className="text-sm font-medium hover:no-underline">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  {chapter.title}
                </div>
              </AccordionTrigger>
              <AccordionContent className="pl-4">
                <ul className="space-y-1">
                  {chapter.methods.map((method) => (
                    <li key={method.name}>
                      <Link
                        to={method.path}
                        className={cn(
                          'flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors',
                          location.pathname === method.path
                            ? 'bg-primary text-primary-foreground'
                            : 'hover:bg-accent hover:text-accent-foreground'
                        )}
                      >
                        <Variable className="h-4 w-4" />
                        {method.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </nav>
    </aside>
  );
}
