import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Olá! Sou o assistente virtual da clínica. Como posso ajudá-lo hoje?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputMessage('');

    // Simular resposta do bot
    setTimeout(() => {
      const botResponse = getBotResponse(inputMessage);
      const botMessage: Message = {
        id: messages.length + 2,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  const getBotResponse = (message: string): string => {
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('horário') || lowerMessage.includes('horario') || lowerMessage.includes('funciona')) {
      return 'Nosso horário de atendimento é de segunda a sexta, das 8h às 18h, e aos sábados das 8h às 12h.';
    }
    
    if (lowerMessage.includes('agendar') || lowerMessage.includes('marcar')) {
      return 'Para agendar seus exames, clique no botão "Agendar Exame" na página inicial. Você poderá escolher os exames e a data desejada.';
    }
    
    if (lowerMessage.includes('exame') || lowerMessage.includes('tipos')) {
      return 'Oferecemos diversos tipos de exames ocupacionais: Clínico, Audiometria, Acuidade Visual, Espirometria, ECG, Raio-X, exames laboratoriais e muito mais. Consulte nossa lista completa no formulário de agendamento.';
    }
    
    if (lowerMessage.includes('pagamento') || lowerMessage.includes('pagar')) {
      return 'Aceitamos pagamento em dinheiro, cartão de débito, cartão de crédito e PIX. O pagamento deve ser realizado na recepção da clínica.';
    }
    
    if (lowerMessage.includes('resultado') || lowerMessage.includes('laudo')) {
      return 'Os resultados dos exames ficam disponíveis em sua área do paciente. Você pode acessá-los fazendo login com seu CPF.';
    }
    
    if (lowerMessage.includes('documento') || lowerMessage.includes('levar')) {
      return 'Traga um documento de identidade com foto (RG ou CNH) e a guia de exames impressa ou no celular.';
    }
    
    if (lowerMessage.includes('endereço') || lowerMessage.includes('endereco') || lowerMessage.includes('localização')) {
      return 'Nossa clínica está localizada na Rua Principal, 123 - Centro. Entre em contato para mais informações.';
    }
    
    if (lowerMessage.includes('telefone') || lowerMessage.includes('contato')) {
      return 'Você pode entrar em contato conosco pelo telefone (11) 1234-5678 ou pelo email contato@clinica.com.br';
    }

    return 'Desculpe, não entendi sua pergunta. Você pode perguntar sobre: horários, agendamentos, tipos de exames, formas de pagamento, resultados, documentos necessários ou localização.';
  };

  return (
    <>
      {/* Botão flutuante */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-50"
        size="icon"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </Button>

      {/* Janela do chat */}
      {isOpen && (
        <Card className="fixed bottom-24 right-6 w-96 h-[500px] shadow-2xl z-50 flex flex-col">
          <div className="bg-primary text-primary-foreground p-4 rounded-t-lg">
            <h3 className="font-semibold">Assistente Virtual</h3>
            <p className="text-sm opacity-90">Estamos aqui para ajudar!</p>
          </div>

          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.sender === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                    <span className="text-xs opacity-70 mt-1 block">
                      {message.timestamp.toLocaleTimeString('pt-BR', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Digite sua mensagem..."
                className="flex-1"
              />
              <Button onClick={handleSendMessage} size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
}