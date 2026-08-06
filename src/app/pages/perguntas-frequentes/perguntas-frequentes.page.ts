import { Component } from '@angular/core';
import { Location } from '@angular/common';

interface FaqTableRow {
  label: string;
  value: string;
  highlight?: boolean;
}

interface FaqItem {
  question: string;
  /** Parágrafos da resposta. Pode conter tags simples como <strong>. */
  paragraphs: string[];
  /** Tabela opcional exibida ao final da resposta (ex.: tabela de preços). */
  table?: FaqTableRow[];
}

@Component({
  selector: 'app-perguntas-frequentes',
  templateUrl: './perguntas-frequentes.page.html',
  styleUrls: ['./perguntas-frequentes.page.scss'],
  standalone: false,
})
export class PerguntasFrequentesPage {
  readonly faqs: FaqItem[] = [
    {
      question: 'Como funciona o app SPOT?',
      paragraphs: [
        'Você vai até uma estação SPOT, escaneia o QR Code na porta do armário e retira sua cadeira de praia. Ao final do dia, devolve a cadeira no armário e paga apenas pelo tempo que usou.',
      ],
    },
    {
      question: 'Como retirar uma cadeira?',
      paragraphs: [
        'Na tela inicial, toque em <strong>Retirar cadeira</strong> e aponte a câmera para o QR Code da porta do armário. Se preferir, informe no campo abaixo do leitor o código impresso na própria porta.',
        'Depois de confirmar a forma de pagamento, a porta é liberada e a cadeira é sua.',
      ],
    },
    {
      question: 'Como devolver uma cadeira?',
      paragraphs: [
        'Com o aluguel em andamento, o botão da tela inicial muda para <strong>Devolver cadeira</strong>. Escaneie o QR Code de uma porta livre, guarde a cadeira e pronto.',
        'Como a estação tem 10 cadeiras e 10 portas, sempre há uma porta livre esperando pela sua devolução.',
      ],
    },
    {
      question: 'Como é calculado o valor da locação?',
      paragraphs: ['Pelo tempo entre a retirada e a devolução:'],
      table: [
        { label: 'Até 1 hora', value: 'Grátis', highlight: true },
        { label: 'Até 2 horas', value: 'R$ 6,00' },
        { label: 'Até 3 horas', value: 'R$ 8,00' },
        { label: 'Até 4 horas', value: 'R$ 10,00' },
        { label: 'Acima de 4 horas', value: 'R$ 12,00' },
      ],
    },
    {
      question: 'Quando o pagamento é cobrado?',
      paragraphs: [
        'Na devolução, quando já sabemos quanto tempo você usou a cadeira.',
        'Ao iniciar o aluguel, a SPOT se reserva no direito de realizar uma pré-autorização (caução) de <strong>R$ 200,00</strong> no seu cartão de crédito, como garantia pela utilização da cadeira. Esse valor é integralmente liberado após confirmada a devolução.',
      ],
    },
    {
      question: 'O que acontece se eu não devolver a cadeira?',
      paragraphs: [
        'O aluguel só é encerrado quando a cadeira volta para o armário. Enquanto a devolução não é confirmada, a caução de <strong>R$ 200,00</strong> permanece retida no seu cartão.',
        'Se algo aconteceu com a cadeira ou você não consegue devolvê-la, fale com a gente pelo WhatsApp para resolvermos juntos.',
      ],
    },
    {
      question: 'O que fazer se o armário não abrir após escanear o QR Code?',
      paragraphs: [
        'Confira se o código escaneado é o da porta em que você está e tente novamente. Se ainda assim não abrir, informe o número impresso na porta no campo de código.',
        'Se o problema continuar, chame a equipe pelo WhatsApp — atendemos todos os dias, das 8h às 20h.',
      ],
    },
    {
      question: 'O QR Code não está funcionando. O que devo fazer?',
      paragraphs: [
        'Limpe a lente da câmera, aproxime o celular do código e verifique a iluminação do local.',
        'Você também pode informar o código da porta no campo abaixo do leitor — ele fica impresso ao lado do QR Code.',
      ],
    },
    {
      question: 'Onde fica a estação SPOT?',
      paragraphs: [
        'Nossa estação fica na <strong>Guarderia Surf Club</strong>, na Rua Francisco Otaviano, 42, em Copacabana. O endereço na tela inicial abre direto no Google Maps.',
      ],
    },
    {
      question: 'Como troco meu cartão de pagamento?',
      paragraphs: [
        'Em <strong>Perfil › Dados de pagamento</strong> você adiciona ou troca o cartão a qualquer momento.',
        'Os pagamentos são processados pela Stripe e a SPOT não armazena os números do seu cartão.',
      ],
    },
  ];

  constructor(private readonly location: Location) {}

  goBack(): void {
    this.location.back();
  }
}
