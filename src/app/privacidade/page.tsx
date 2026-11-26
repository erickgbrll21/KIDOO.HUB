import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { metaPagina } from "@/lib/seo";

export const metadata: Metadata = metaPagina(
  "/privacidade",
  "Política de Privacidade",
  "Como a Kidoo Hub trata os dados de quem visita o site, preenche um formulário ou conversa pelo WhatsApp.",
);

export default function PrivacidadePage() {
  return (
    <>
      <Header />
      <main className="bg-paper px-5 pt-28 pb-20 text-tinta sm:px-8">
        <article className="mx-auto max-w-3xl">
          <h1 className="font-display text-4xl font-extrabold tracking-[-0.02em] sm:text-5xl">Política de Privacidade</h1>
          <p className="mt-4 text-sm text-musgo">Última atualização: 20 de novembro de 2026</p>
          <div className="mt-8 space-y-4 text-base leading-relaxed">
            <p>
              Esta política explica como a <strong>KIDOO TECNOLOGIA LTDA</strong>, inscrita no CNPJ sob o nº{" "}
              <strong>69.251.326/0001-98</strong>, com sede em Belo Horizonte, Minas Gerais (&quot;Kidoo Hub&quot;,
              &quot;nós&quot;), trata os dados pessoais de quem visita o site kidoohub.com.br, preenche nossos formulários
              ou conversa com a Kidoo Hub pelo WhatsApp.
            </p>
            <p>Seguimos a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, &quot;LGPD&quot;).</p>
            <p>
              Dúvidas e pedidos sobre seus dados: <strong>pedro@kidoohub.com.br</strong>.
            </p>
          </div>

          <h2 className="mt-12 font-display text-2xl font-bold tracking-[-0.02em]">1. Quais dados coletamos</h2>
          <h3 className="mt-6 font-display text-lg font-bold">Dados que você nos informa</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
            <li>No formulário do site: nome, número de WhatsApp, nome da empresa e segmento, CNPJ (opcional), os desafios que você marcar e o volume aproximado de atendimentos.</li>
            <li>Na conversa pelo WhatsApp: o conteúdo das mensagens que você envia (texto, áudios e arquivos), seu nome e número, e as informações que você compartilhar sobre a sua empresa.</li>
            <li>Ao agendar uma conversa com nosso time: data e horário escolhidos e, se você informar, seu e-mail para receber o convite.</li>
          </ul>
          <h3 className="mt-6 font-display text-lg font-bold">Dados coletados automaticamente</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
            <li>Dados de navegação: endereço IP, tipo de navegador e de dispositivo, páginas visitadas, data e hora de acesso e a página de onde você veio.</li>
            <li>Cookies e tecnologias de medição (ver item 6).</li>
            <li>Quando você chega pelo WhatsApp a partir de um anúncio, a identificação do anúncio que originou a conversa.</li>
          </ul>
          <h3 className="mt-6 font-display text-lg font-bold">Dados de fontes públicas</h3>
          <p className="mt-3 leading-relaxed">
            Quando você informa um CNPJ, ou quando sua empresa é uma possível cliente, podemos consultar dados públicos do cadastro de empresas da Receita Federal (razão social, atividade, endereço comercial e quadro de sócios).
          </p>
          <p className="mt-3 leading-relaxed">
            Não pedimos dados sensíveis (como dados de saúde) no site nem na nossa conversa comercial. Pedimos que você não os envie.
          </p>

          <h2 className="mt-12 font-display text-2xl font-bold tracking-[-0.02em]">2. Para que usamos os dados e com qual base legal</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse text-left text-sm leading-relaxed">
              <thead>
                <tr className="border-b border-linha">
                  <th className="py-3 pr-4 font-semibold">Finalidade</th>
                  <th className="py-3 font-semibold">Base legal (LGPD, art. 7º)</th>
                </tr>
              </thead>
              <tbody className="text-tinta">
                {[
                  ["Responder ao seu contato, entender a necessidade da sua empresa e preparar o diagnóstico gratuito", "Procedimentos preliminares a um contrato, a seu pedido (inciso V)"],
                  ["Agendar, confirmar, remarcar e lembrar a conversa com nosso time", "Procedimentos preliminares a um contrato (inciso V)"],
                  ["Registrar o contato no nosso sistema de relacionamento e fazer o acompanhamento comercial", "Legítimo interesse (inciso IX)"],
                  ["Contatar empresas que podem se beneficiar dos nossos serviços, usando dados públicos de empresas", "Legítimo interesse (inciso IX), com opção de não receber novos contatos a qualquer momento"],
                  ["Medir o desempenho do site e dos anúncios", "Consentimento, quando exigido para cookies, ou legítimo interesse (incisos I e IX)"],
                  ["Prestar os serviços contratados e emitir cobranças", "Execução de contrato (inciso V)"],
                  ["Cumprir obrigações legais e fiscais e guardar registros de acesso", "Cumprimento de obrigação legal (inciso II)"],
                  ["Exercer direitos em processos", "Exercício regular de direitos (inciso VI)"],
                ].map(([fim, base]) => (
                  <tr key={fim} className="border-b border-linha align-top">
                    <td className="py-3 pr-4">{fim}</td>
                    <td className="py-3 text-musgo">{base}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="mt-12 font-display text-2xl font-bold tracking-[-0.02em]">3. Atendimento por inteligência artificial</h2>
          <p className="mt-4 leading-relaxed">
            O primeiro atendimento da Kidoo Hub no WhatsApp é feito por uma assistente virtual com inteligência artificial. Ela responde dúvidas, faz algumas perguntas sobre a sua empresa e agenda a conversa com nosso time.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
            <li>Se você perguntar, ela informa que é uma inteligência artificial.</li>
            <li>Você pode pedir para falar com uma pessoa a qualquer momento.</li>
            <li>Para entender áudios, convertemos a sua mensagem de voz em texto.</li>
            <li>A assistente não toma decisões que afetem seus direitos. Propostas e contratos são sempre tratados por uma pessoa do nosso time.</li>
          </ul>

          <h2 className="mt-12 font-display text-2xl font-bold tracking-[-0.02em]">4. Com quem compartilhamos</h2>
          <p className="mt-4 leading-relaxed">Não vendemos dados pessoais.</p>
          <p className="mt-3 leading-relaxed">
            Compartilhamos dados apenas com fornecedores que nos ajudam a operar, sempre no limite do necessário e sob obrigação de confidencialidade e segurança:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
            <li>hospedagem do site e serviços de nuvem;</li>
            <li>banco de dados e sistema de relacionamento com clientes;</li>
            <li>plataformas de automação e de inteligência artificial que fazem o atendimento;</li>
            <li>WhatsApp (Meta Platforms), canal das conversas;</li>
            <li>ferramentas de agenda e videoconferência;</li>
            <li>ferramentas de medição de anúncios (ver item 6).</li>
          </ul>
          <p className="mt-3 leading-relaxed">Também podemos compartilhar dados com autoridades públicas, quando a lei exigir ou por ordem judicial.</p>

          <h2 className="mt-12 font-display text-2xl font-bold tracking-[-0.02em]">5. Transferência internacional</h2>
          <p className="mt-4 leading-relaxed">
            Alguns dos nossos fornecedores armazenam ou processam dados em servidores fora do Brasil, como nos Estados Unidos. Nesses casos, a transferência segue o art. 33 da LGPD, com fornecedores que adotam cláusulas contratuais e medidas de segurança compatíveis com a lei brasileira.
          </p>

          <h2 className="mt-12 font-display text-2xl font-bold tracking-[-0.02em]">6. Cookies e medição</h2>
          <p className="mt-4 leading-relaxed">Usamos:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
            <li><strong>Cookies necessários</strong>, para o site funcionar.</li>
            <li><strong>Cookies de medição e publicidade</strong>, como o Pixel da Meta, para saber quais anúncios trazem visitas e contatos e para mostrar nossos anúncios a quem já visitou o site.</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            Na primeira visita, o site pergunta se você aceita os cookies de medição e publicidade. Eles só são ativados se você clicar em &quot;Aceitar&quot;. Se recusar, o site funciona normalmente. Você também pode bloquear ou apagar cookies nas configurações do seu navegador a qualquer momento.
          </p>

          <h2 className="mt-12 font-display text-2xl font-bold tracking-[-0.02em]">7. Por quanto tempo guardamos</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
            <li><strong>Contatos comerciais</strong> (formulário e conversas que não viraram contrato): até 24 meses após o último contato. Depois disso, os dados são apagados ou anonimizados.</li>
            <li><strong>Clientes:</strong> durante o contrato e, depois dele, pelo prazo exigido pela legislação fiscal e para defesa em eventuais processos (em geral, 5 anos).</li>
            <li><strong>Registros de acesso ao site:</strong> 6 meses, como exige o Marco Civil da Internet (Lei nº 12.965/2014).</li>
            <li><strong>Pedido de não receber contatos:</strong> guardamos apenas o número ou e-mail e a data do pedido, para garantir que ele seja respeitado.</li>
          </ul>

          <h2 className="mt-12 font-display text-2xl font-bold tracking-[-0.02em]">8. Seus direitos</h2>
          <p className="mt-4 leading-relaxed">Pela LGPD (art. 18), você pode, a qualquer momento:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
            <li>confirmar se tratamos seus dados e ter acesso a eles;</li>
            <li>corrigir dados incompletos, inexatos ou desatualizados;</li>
            <li>pedir a anonimização, o bloqueio ou a eliminação de dados desnecessários ou tratados em desacordo com a lei;</li>
            <li>pedir a portabilidade dos dados;</li>
            <li>pedir a eliminação dos dados tratados com base no seu consentimento e revogar esse consentimento;</li>
            <li>saber com quem compartilhamos seus dados;</li>
            <li>opor-se a um tratamento feito com base no legítimo interesse, inclusive pedir para não receber novos contatos comerciais.</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            Para exercer qualquer direito, escreva para <strong>pedro@kidoohub.com.br</strong>. No WhatsApp, basta pedir para não receber mais mensagens. Podemos pedir uma confirmação de identidade antes de atender o pedido, e respondemos em até 15 dias.
          </p>
          <p className="mt-3 leading-relaxed">Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).</p>

          <h2 className="mt-12 font-display text-2xl font-bold tracking-[-0.02em]">9. Segurança</h2>
          <p className="mt-4 leading-relaxed">
            Adotamos medidas técnicas e administrativas para proteger os dados: conexão criptografada (HTTPS), acesso restrito por pessoa e por função, senhas e chaves guardadas fora do código e fornecedores com padrões de segurança reconhecidos. Nenhum sistema é totalmente imune a incidentes. Se ocorrer um incidente que possa trazer risco ou dano relevante, avisaremos os titulares afetados e a ANPD, como prevê a lei.
          </p>

          <h2 className="mt-12 font-display text-2xl font-bold tracking-[-0.02em]">10. Quando prestamos serviço para outras empresas</h2>
          <p className="mt-4 leading-relaxed">
            Quando a Kidoo Hub opera o atendimento de uma empresa cliente (por exemplo, uma clínica), os dados das pessoas atendidas pertencem a essa empresa, que é a controladora. Nesse caso, a Kidoo Hub atua como operadora: trata os dados apenas para prestar o serviço contratado e segundo as instruções da empresa cliente. Para exercer seus direitos sobre esses dados, procure diretamente a empresa que atendeu você.
          </p>

          <h2 className="mt-12 font-display text-2xl font-bold tracking-[-0.02em]">11. Crianças e adolescentes</h2>
          <p className="mt-4 leading-relaxed">
            Nosso site e nossos serviços são voltados a empresas e profissionais. Não coletamos intencionalmente dados de menores de 18 anos.
          </p>

          <h2 className="mt-12 font-display text-2xl font-bold tracking-[-0.02em]">12. Alterações desta política</h2>
          <p className="mt-4 leading-relaxed">
            Podemos atualizar esta política. A versão em vigor fica sempre nesta página, com a data da última atualização no topo.
          </p>

          <h2 className="mt-12 font-display text-2xl font-bold tracking-[-0.02em]">13. Contato</h2>
          <p className="mt-4 leading-relaxed">
            <strong>KIDOO TECNOLOGIA LTDA</strong> · CNPJ 69.251.326/0001-98 · Belo Horizonte, Minas Gerais
            <br />
            E-mail: <strong>pedro@kidoohub.com.br</strong>
          </p>
          <p className="mt-10">
            <Link href="/" className="text-sm font-semibold underline underline-offset-2">
              Voltar ao início
            </Link>
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
