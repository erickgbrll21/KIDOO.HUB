export function ChatCena({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full max-w-sm rounded-[1.75rem] bg-moss p-5 text-white ${className}`} aria-label="Exemplo de conversa no WhatsApp">
      <p className="text-xs tracking-wide text-white/70">WhatsApp</p>
      <p className="mt-4 ml-auto max-w-[16rem] rounded-2xl rounded-br-md bg-white/10 px-4 py-3 text-sm leading-relaxed">
        Oi! Tem horário amanhã?
      </p>
      <p className="mt-3 max-w-[18rem] rounded-2xl rounded-bl-md bg-white px-4 py-3 text-sm leading-relaxed text-moss">
        Tenho às 10h ou às 15h. Qual fica melhor pra você?
      </p>
    </div>
  );
}
