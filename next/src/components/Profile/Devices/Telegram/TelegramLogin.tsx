'use client'
import { useEffect } from "react";

export default function TelegramLogin() {
  useEffect(() => {
    // Cria o script do Telegram
    const script = document.createElement("script");
    script.src = "https://telegram.org/js/telegram-widget.js?22";
    script.async = true;
    script.setAttribute("data-telegram-login", "ECiladaBot");
    script.setAttribute("data-size", "large");
    script.setAttribute("data-radius", "4");
    script.setAttribute("data-onauth", "onTelegramAuth(user)");

    // Adiciona o script dentro do container
    const container = document.getElementById("telegram-login");
    if (container) container.appendChild(script);

    // Define a função global para captura do login
    (window as any).onTelegramAuth = function (user: any) {
      alert(
        `Logged in as ${user.first_name} ${user.last_name || ""} (${user.id}${
          user.username ? ", @" + user.username : ""
        })`
      );
      // Aqui você pode enviar os dados para o back-end via fetch()
    };
  }, []);

  return <div id="telegram-login"></div>;
}
