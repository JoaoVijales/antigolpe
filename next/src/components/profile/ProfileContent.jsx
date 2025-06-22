import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, Edit3, Save, XCircle } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const ProfileContent = ({ user, userName, updateUser, handleFeatureClick }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(userName);

  useEffect(() => {
    setTempName(userName);
  }, [userName]);

  const handleEditToggle = () => {
    if (isEditing) {
      setTempName(userName); 
    }
    setIsEditing(!isEditing);
  };

  const handleNameChange = (e) => {
    setTempName(e.target.value);
  };

  const handleSaveChanges = () => {
    if (tempName.trim() === "") {
      toast({
        title: "Erro ao salvar",
        description: "O nome não pode estar vazio.",
        variant: "destructive",
      });
      return;
    } else if (tempName.length() > 12){
        toast({
            title: "Erro ao salvar",
            description: "O nome não pode ter mais que 12 caracteres",
            variant: "destructive",
        });
        return;
    }
    updateUser(tempName);
    setIsEditing(false);
    toast({
      title: "Sucesso!",
      description: "Seu nome foi atualizado.",
      className: "bg-green-500 text-white border-green-600",
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-neutral-850 p-8 rounded-xl shadow-xl mb-8"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-white flex items-center">
          <User className="w-6 h-6 mr-3 text-primary" />
          Informações do Perfil
        </h3>
        <Button variant="ghost" onClick={handleEditToggle} className="text-primary hover:text-yellow-400">
          {isEditing ? <XCircle className="w-5 h-5 mr-2" /> : <Edit3 className="w-5 h-5 mr-2" />}
          {isEditing ? 'Cancelar Edição' : 'Editar Perfil'}
        </Button>
      </div>

      <div className="flex items-center space-x-6 mb-6">
        <Avatar className="h-24 w-24">
          <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${userName}`} alt={userName} />
          <AvatarFallback>{userName.substring(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-3">
          <div>
            <Label htmlFor="name" className="text-gray-400">Nome</Label>
            {isEditing ? (
              <Input 
                id="name" 
                type="text" 
                value={tempName} 
                onChange={handleNameChange} 
                className="bg-neutral-700 border-neutral-600 text-gray-100 mt-1"
              />
            ) : (
              <p className="text-lg text-white mt-1">{userName}</p>
            )}
          </div>
        </div>
      </div>
      
      <div className="space-y-3 mb-6">
         <div>
            <Label htmlFor="email" className="text-gray-400">Email</Label>
            <p className="text-lg text-gray-300 mt-1">{user?.email||""} (não editável)</p>
          </div>
          <div>
            <Label htmlFor="status" className="text-gray-400">Status da Conta</Label>
            <p className={`text-lg mt-1 text-yellow-400`}>{user?.plan||"Gratuito"}</p>
          </div>
      </div>


      {isEditing && (
        <div className="flex justify-end">
          <Button onClick={handleSaveChanges} className="bg-primary hover:bg-blue-500 text-primary-foreground">
            <Save className="w-5 h-5 mr-2" />
            Salvar Alterações
          </Button>
        </div>
      )}
    </motion.div>
  );
};

export default ProfileContent;