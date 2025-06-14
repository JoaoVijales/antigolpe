import { useState } from "react";
import styles from "./Chat.module.css";

export default function ChatPage() {
  const [messages, setMessages] = useState<Array<{text: string}>>([]);
  const [input, setInput] = useState("");


  return (
    <div className={styles.container}>
      <h1>É Cilada Bot!</h1>

      <div className={styles.chatBox}>
        {messages.map((msg, idx) => (
          <div key={idx} className={styles.message}>
            <strong>usuario:</strong> {msg.text}
          </div>
        ))}
      </div>

      <form className={styles.form}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className={styles.input}
          placeholder="envie um link suspeito..."
        />
        <button type="submit" className={styles.button}>Enviar</button>
      </form>
    </div>
  );
}

