import { toast } from "@/components/LandingPage/components/ui/use-toast";

export const handleSignOut = async () => {
    try {
        toast({
            title: "Logout realizado!",
            description: "Você foi desconectado com sucesso.",
            className: "bg-blue-500 text-white border-blue-600"
        });

    } catch (error) {
        toast({
            title: "Erro ao Sair",
            //description: error.message,
            variant: "destructive",
        });
    }
};
