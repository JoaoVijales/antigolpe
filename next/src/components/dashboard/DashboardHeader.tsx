import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { UserCircle, LogOut, Menu, Settings as SettingsIcon } from 'lucide-react'; 
import { useRouter } from 'next/navigation';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AuthState, useAuthContext  } from '@/context/AuthContext';
import { useLocale } from 'next-intl';


interface DashboardHeaderProps {
  user: AuthState['user'];
  userName?: string;
}

// Função declarada com ref como segundo parâmetro
function DashboardHeader(
  props: DashboardHeaderProps,
  ref: React.Ref<HTMLButtonElement>
) {
  const { user, userName } = props;
  const navigate = useRouter().push;
  const {logout} = useAuthContext();
  const [email, setEmail] = useState("")
  const locale  = useLocale()

  const handleLogout = async () => {
    logout();
    navigate(`/${locale}`);
  };

  useEffect(()=> {
    if (user) {
      setEmail(user.email || '')
    }
  }, [user])

  return (
    <div className="flex justify-between items-center mb-8 pb-4 border-b border-neutral-800">
      <div className="flex items-center">
        <Button variant="ghost" size="icon" className="md:hidden mr-2 text-gray-300 hover:text-white">
          <Menu className="h-6 w-6" />
        </Button>
        <h2 className="text-3xl font-semibold text-white hidden md:block">Dashboard</h2>
      </div>
      <div className="flex items-center space-x-4">
        <span className="text-gray-300 hidden sm:inline">Olá, {userName}!</span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0" ref={ref}>
              <UserCircle className="h-8 w-8 text-gray-300 hover:text-primary" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 bg-neutral-800 border-neutral-700 text-gray-200" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{userName}</p>
                <p className="text-xs leading-none text-gray-400">{email}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-neutral-700" />
            <DropdownMenuItem onClick={() => navigate(`/${locale}/dashboard`)} className="hover:bg-neutral-700 focus:bg-neutral-700 cursor-pointer">
              <UserCircle className="mr-2 h-4 w-4" />
              Dashboard
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate(`/${locale}/profile`)} className="hover:bg-neutral-700 focus:bg-neutral-700 cursor-pointer">
              <SettingsIcon className="mr-2 h-4 w-4" />
              Configurações
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate(`/${locale}/feedback`)} className="hover:bg-neutral-700 focus:bg-neutral-700 cursor-pointer">
              Enviar Feedback
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-neutral-700" />
            <DropdownMenuItem onClick={handleLogout} className="text-red-400 hover:bg-red-500/20 focus:bg-red-500/20 focus:text-red-400 cursor-pointer">
              <LogOut className="mr-2 h-4 w-4" />
              Sair
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

// Exporta o componente com forwardRef usando a função declarada
export default React.forwardRef<HTMLButtonElement, DashboardHeaderProps>(DashboardHeader);
