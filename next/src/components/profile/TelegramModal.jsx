import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/use-toast';

const TelegramModal = ({ isOpen, setIsOpen, handleFeatureClick }) => {
  const [telegramUid, setTelegramUid] = useState('');

  const handleConnect = () => {
    if (!telegramUid.trim()) {
      toast({
        title: "UID Inválido",
        description: "Por favor, insira um UID do Telegram válido.",
        variant: "destructive",
      });
      return;
    }
    //handleFeatureClick(`Conexão com UID: ${telegramUid}`);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="bg-neutral-850 border-neutral-700 text-white">
        <DialogHeader>
          <DialogTitle className="text-primary">Gerenciar Conexão com Telegram</DialogTitle>
          <DialogDescription className="text-gray-400">
            Conecte ou troque sua conta do Telegram. Insira seu User ID para vincular sua conta.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="telegram-uid" className="text-right text-gray-300">
              User ID
            </Label>
            <Input
              id="telegram-uid"
              value={telegramUid}
              onChange={(e) => setTelegramUid(e.target.value)}
              className="col-span-3 bg-neutral-700 border-neutral-600 text-gray-100 focus:ring-primary"
              placeholder="Ex: 123456789"
            />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary" className="bg-neutral-700 hover:bg-neutral-600 text-gray-200">
              Cancelar
            </Button>
          </DialogClose>
          <Button type="button" onClick={handleConnect} className="bg-primary hover:bg-blue-500 text-primary-foreground">
            Conectar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default TelegramModal;