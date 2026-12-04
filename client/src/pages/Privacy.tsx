import { motion } from "framer-motion";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useSeo } from "@/hooks/use-seo";

export const privacySeo = {
  title: "Política de Privacidade | AG LABS",
  description:
    "Saiba como a AG LABS trata dados pessoais em seus serviços de IA e automação, incluindo atendimento pelo WhatsApp, e como exercer seus direitos.",
  path: "/privacy",
  noindex: true,
};

export default function Privacy() {
  return <PrivacyPage />;
}

export function PrivacyPage({ animateOnEntry = true }: { animateOnEntry?: boolean }) {
  useSeo(privacySeo);

  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main className="pt-32 pb-20 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={animateOnEntry ? { opacity: 0, y: 20 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Política de <span className="text-gradient">Privacidade</span>
            </h1>
            <p className="text-white/50 mb-12">Última atualização: 4 de dezembro de 2026</p>
            
            <div className="prose prose-invert prose-lg max-w-none">
              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4 text-white">1. Introdução</h2>
                <p className="text-white/70 leading-relaxed mb-4">
                  A AG LABS está comprometida em proteger sua privacidade. Esta Política de Privacidade explica 
                  como coletamos, usamos, armazenamos e protegemos suas informações pessoais quando você utiliza 
                  nossos serviços ou visita nosso site.
                </p>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4 text-white">2. Informações que Coletamos</h2>
                <p className="text-white/70 leading-relaxed mb-4">
                  Podemos coletar os seguintes tipos de informações:
                </p>
                <ul className="list-disc list-inside text-white/70 space-y-2 ml-4">
                  <li><strong className="text-white">Informações de Contato:</strong> Nome, email, telefone, empresa</li>
                  <li><strong className="text-white">Informações de Uso:</strong> Dados sobre como você interage com nosso site</li>
                  <li><strong className="text-white">Informações do Projeto:</strong> Dados fornecidos para execução dos serviços contratados</li>
                  <li><strong className="text-white">Dados Técnicos:</strong> Endereço IP, tipo de navegador, sistema operacional</li>
                </ul>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4 text-white">3. Como Usamos Suas Informações</h2>
                <p className="text-white/70 leading-relaxed mb-4">
                  Utilizamos suas informações para:
                </p>
                <ul className="list-disc list-inside text-white/70 space-y-2 ml-4">
                  <li>Fornecer e melhorar nossos serviços</li>
                  <li>Comunicar-nos sobre projetos e atualizações</li>
                  <li>Enviar informações relevantes sobre nossos serviços (com seu consentimento)</li>
                  <li>Cumprir obrigações legais e contratuais</li>
                  <li>Analisar e melhorar a experiência do usuário em nosso site</li>
                </ul>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4 text-white">4. Proteção de Dados</h2>
                <p className="text-white/70 leading-relaxed mb-4">
                  Implementamos medidas de segurança técnicas e organizacionais apropriadas para proteger 
                  suas informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição. 
                  Isso inclui:
                </p>
                <ul className="list-disc list-inside text-white/70 space-y-2 ml-4">
                  <li>Criptografia de dados em trânsito e em repouso</li>
                  <li>Controles de acesso rigorosos</li>
                  <li>Monitoramento contínuo de segurança</li>
                  <li>Treinamento regular da equipe sobre práticas de privacidade</li>
                </ul>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4 text-white">5. Compartilhamento de Dados</h2>
                <p className="text-white/70 leading-relaxed mb-4">
                  Não vendemos suas informações pessoais. Podemos compartilhar dados apenas nas seguintes situações:
                </p>
                <ul className="list-disc list-inside text-white/70 space-y-2 ml-4">
                  <li>Com prestadores de serviços que nos auxiliam na operação (sob acordo de confidencialidade)</li>
                  <li>Quando exigido por lei ou ordem judicial</li>
                  <li>Para proteger nossos direitos legais</li>
                  <li>Com seu consentimento explícito</li>
                </ul>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4 text-white">6. Seus Direitos (LGPD)</h2>
                <p className="text-white/70 leading-relaxed mb-4">
                  De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem os seguintes direitos:
                </p>
                <ul className="list-disc list-inside text-white/70 space-y-2 ml-4">
                  <li>Confirmar a existência de tratamento de dados</li>
                  <li>Acessar seus dados pessoais</li>
                  <li>Corrigir dados incompletos ou desatualizados</li>
                  <li>Solicitar anonimização, bloqueio ou eliminação de dados</li>
                  <li>Solicitar portabilidade dos dados</li>
                  <li>Revogar consentimento a qualquer momento</li>
                </ul>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4 text-white">7. Cookies</h2>
                <p className="text-white/70 leading-relaxed mb-4">
                  Nosso site pode utilizar cookies para melhorar sua experiência de navegação. 
                  Cookies são pequenos arquivos de texto armazenados em seu dispositivo que nos ajudam a 
                  entender como você usa nosso site e a personalizar sua experiência.
                </p>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4 text-white">8. Retenção de Dados</h2>
                <p className="text-white/70 leading-relaxed mb-4">
                  Mantemos suas informações pessoais apenas pelo tempo necessário para cumprir os propósitos 
                  descritos nesta política, a menos que um período de retenção mais longo seja exigido por lei.
                </p>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4 text-white">9. Alterações nesta Política</h2>
                <p className="text-white/70 leading-relaxed mb-4">
                  Podemos atualizar esta Política de Privacidade periodicamente. Notificaremos sobre 
                  alterações significativas publicando a nova política em nosso site com a data de atualização.
                </p>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4 text-white">10. Contato</h2>
                <p className="text-white/70 leading-relaxed">
                  Para exercer seus direitos ou esclarecer dúvidas sobre esta Política de Privacidade, 
                  entre em contato conosco através do WhatsApp ou email disponibilizados em nosso site.
                </p>
              </section>

              <section id="atendimento-whatsapp" className="mb-12 scroll-mt-32 space-y-4 text-white/70 leading-relaxed">
                <h2 className="text-2xl font-bold text-white">11. Atendimento automatizado pelo WhatsApp</h2>
                <p>
                  A AG Labs Intelligence LTDA (AG LABS) presta um serviço privado de atendimento com inteligência artificial
                  a empresas contratantes. A empresa com a qual você conversa é a controladora dos dados do atendimento.
                  A AG LABS atua como operadora, tratando os dados conforme as instruções da empresa para prestar o serviço.
                </p>

                <h3 className="text-xl font-semibold text-white">Dados e finalidades</h3>
                <p>
                  O atendimento pode receber seu número de WhatsApp, nome de perfil, mensagens, mídias que você envia e
                  registros como horários e status de entrega. A conversa pode incluir dados que você informa para um pedido,
                  como nome do destinatário e endereço de entrega. Esses dados são usados para responder dúvidas, dar andamento
                  a solicitações e pedidos, manter o contexto da conversa e encaminhar o atendimento à equipe da empresa quando necessário.
                </p>

                <h3 className="text-xl font-semibold text-white">Como funciona o tratamento</h3>
                <p>
                  A plataforma WhatsApp Business da Meta transporta as mensagens. O assistente usa o Hermes Agent, hospedado
                  em infraestrutura privada administrada pela AG LABS. Conforme a configuração contratada, serviços de apoio,
                  como provedores de modelos de IA, podem processar os dados necessários para gerar respostas ou executar
                  operações do atendimento. O histórico pode ser mantido para continuar o atendimento e cumprir obrigações legais
                  ou contratuais, conforme a finalidade e as regras aplicáveis à empresa contratante.
                </p>

                <h3 id="exclusao-de-dados" className="scroll-mt-32 text-xl font-semibold text-white">Seus direitos e pedidos de exclusão</h3>
                <p>
                  Você pode pedir acesso, correção ou exclusão dos dados, quando aplicável, pelo canal de atendimento da empresa
                  com a qual conversou. Também pode pedir apoio à AG LABS pelo{" "}
                  <a className="text-purple-300 underline underline-offset-4" href="https://wa.me/5564993259857">
                    WhatsApp da AG LABS
                  </a>.
                  Identifique a empresa e o número usado na conversa para ajudar a localizar o atendimento.
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
