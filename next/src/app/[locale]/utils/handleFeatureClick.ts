import { toast } from '@/components/LandingPage/components/ui/use-toast';

export const handleFeatureClick = () => {
  toast({
    title: "🚧 Funcionalidade em desenvolvimento!",
    description: "Esta área ainda está sendo construída. Volte em breve para novidades! 🚀",
    variant: "default",
    className: "bg-secondary text-secondary-foreground border-secondary/50"
  });
};