import LightningIcon from "./components/LightningIcon";
import WhatsAppButton from "./components/WhatsAppButton";
import ScrollReveal from "./components/ScrollReveal";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-sm border-b border-[#FBBF24]/20">
        <nav className="container mx-auto px-3 md:px-4 py-3 md:py-4 flex items-center justify-between max-w-7xl">
          <div className="flex items-center gap-2 md:gap-3 min-w-0">
            <LightningIcon className="w-6 h-6 md:w-8 md:h-8 text-[#FBBF24] shrink-0" />
            <span className="text-base md:text-xl font-bold text-white truncate">
              Luís Renato
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 lg:gap-8">
            <a
              href="#servicos"
              className="text-sm lg:text-base text-gray-300 hover:text-[#FBBF24] transition-colors whitespace-nowrap"
            >
              Serviços
            </a>
            <a
              href="#sobre"
              className="text-sm lg:text-base text-gray-300 hover:text-[#FBBF24] transition-colors whitespace-nowrap"
            >
              Sobre
            </a>
            <a
              href="#contato"
              className="text-sm lg:text-base text-gray-300 hover:text-[#FBBF24] transition-colors whitespace-nowrap"
            >
              Contato
            </a>
          </div>

          <WhatsAppButton className="inline-flex shrink-0" onlyIcon={true} />
        </nav>
      </header>

      <main id="main-content">
        <section className="relative pt-24 md:pt-32 pb-16 md:pb-20 px-4 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, transparent, transparent 50px, #FBBF24 50px, #FBBF24 51px)",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, transparent, transparent 50px, #FBBF24 50px, #FBBF24 51px)",
              }}
            />
          </div>

          <div className="container mx-auto max-w-7xl relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="animate-blink mb-4 md:mb-6">
                <LightningIcon className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 text-[#FBBF24] mx-auto" />
              </div>
              <h1
                className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 animate-fade-in leading-tight"
                style={{ animationDelay: "0.1s" }}
              >
                Eletricista em{" "}
                <span className="text-[#FBBF24] block sm:inline">
                  São João Nepomuceno
                </span>
              </h1>
              <p
                className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 mb-6 md:mb-8 animate-fade-in leading-relaxed px-2"
                style={{ animationDelay: "0.2s" }}
              >
                Serviços elétricos profissionais com segurança e qualidade para
                sua casa ou empresa
              </p>
              <div
                className="animate-fade-in flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-stretch sm:items-center px-2"
                style={{ animationDelay: "0.3s" }}
              >
                <WhatsAppButton size="large" />
                <a
                  href="#servicos"
                  className="inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-semibold rounded-lg border-2 border-[#FBBF24] text-[#FBBF24] hover:bg-[#FBBF24] hover:text-black transition-all duration-300"
                >
                  Ver Serviços
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="servicos" className="py-16 md:py-20 px-4 bg-[#0a0a0a]">
          <div className="container mx-auto max-w-7xl">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 md:mb-4 leading-tight">
                Nossos <span className="text-[#FBBF24]">Serviços</span>
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto px-2 leading-relaxed">
                Atendimento especializado para todas as suas necessidades
                elétricas
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="scroll-reveal group bg-[#1a1a1a] rounded-xl p-5 md:p-6 border border-[#FBBF24]/20 hover:border-[#FBBF24] transition-all duration-300 hover:shadow-xl hover:shadow-[#FBBF24]/20 hover:-translate-y-2">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-[#FBBF24]/10 rounded-lg flex items-center justify-center mb-3 md:mb-4 group-hover:bg-[#FBBF24] transition-colors duration-300">
                  <svg
                    className="w-6 h-6 md:w-8 md:h-8 text-[#FBBF24] group-hover:text-black transition-colors duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-2 leading-snug">
                  Automação Residencial
                </h3>
                <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                  Modernize sua casa com sistemas inteligentes de controle e
                  automação
                </p>
              </div>

              <div className="scroll-reveal group bg-[#1a1a1a] rounded-xl p-5 md:p-6 border border-[#FBBF24]/20 hover:border-[#FBBF24] transition-all duration-300 hover:shadow-xl hover:shadow-[#FBBF24]/20 hover:-translate-y-2">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-[#FBBF24]/10 rounded-lg flex items-center justify-center mb-3 md:mb-4 group-hover:bg-[#FBBF24] transition-colors duration-300">
                  <svg
                    className="w-6 h-6 md:w-8 md:h-8 text-[#FBBF24] group-hover:text-black transition-colors duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-2 leading-snug">
                  Instalação de Interfone
                </h3>
                <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                  Instalação e manutenção de sistemas de interfone com qualidade
                </p>
              </div>

              <div className="scroll-reveal group bg-[#1a1a1a] rounded-xl p-5 md:p-6 border border-[#FBBF24]/20 hover:border-[#FBBF24] transition-all duration-300 hover:shadow-xl hover:shadow-[#FBBF24]/20 hover:-translate-y-2">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-[#FBBF24]/10 rounded-lg flex items-center justify-center mb-3 md:mb-4 group-hover:bg-[#FBBF24] transition-colors duration-300">
                  <svg
                    className="w-6 h-6 md:w-8 md:h-8 text-[#FBBF24] group-hover:text-black transition-colors duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-2 leading-snug">
                  Quadro de Circuito
                </h3>
                <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                  Instalação e manutenção de quadros elétricos seguindo normas
                  técnicas
                </p>
              </div>

              <div className="scroll-reveal group bg-[#1a1a1a] rounded-xl p-5 md:p-6 border border-[#FBBF24]/20 hover:border-[#FBBF24] transition-all duration-300 hover:shadow-xl hover:shadow-[#FBBF24]/20 hover:-translate-y-2">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-[#FBBF24]/10 rounded-lg flex items-center justify-center mb-3 md:mb-4 group-hover:bg-[#FBBF24] transition-colors duration-300">
                  <svg
                    className="w-6 h-6 md:w-8 md:h-8 text-[#FBBF24] group-hover:text-black transition-colors duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-2 leading-snug">
                  Instalações Elétricas Gerais
                </h3>
                <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                  Instalação de tomadas, interruptores, disjuntores, DPS, DR,
                  luminárias e mais
                </p>
              </div>

              <div className="scroll-reveal group bg-[#1a1a1a] rounded-xl p-5 md:p-6 border border-[#FBBF24]/20 hover:border-[#FBBF24] transition-all duration-300 hover:shadow-xl hover:shadow-[#FBBF24]/20 hover:-translate-y-2">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-[#FBBF24]/10 rounded-lg flex items-center justify-center mb-3 md:mb-4 group-hover:bg-[#FBBF24] transition-colors duration-300">
                  <svg
                    className="w-6 h-6 md:w-8 md:h-8 text-[#FBBF24] group-hover:text-black transition-colors duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-2 leading-snug">
                  Instalação de Ventiladores
                </h3>
                <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                  Instalação profissional de ventiladores de teto e parede
                </p>
              </div>

              <div className="scroll-reveal group bg-[#1a1a1a] rounded-xl p-5 md:p-6 border border-[#FBBF24]/20 hover:border-[#FBBF24] transition-all duration-300 hover:shadow-xl hover:shadow-[#FBBF24]/20 hover:-translate-y-2">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-[#FBBF24]/10 rounded-lg flex items-center justify-center mb-3 md:mb-4 group-hover:bg-[#FBBF24] transition-colors duration-300">
                  <svg
                    className="w-6 h-6 md:w-8 md:h-8 text-[#FBBF24] group-hover:text-black transition-colors duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-2 leading-snug">
                  Padrão de Energia Energisa
                </h3>
                <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                  Instalação e adequação do padrão de entrada conforme normas da
                  Energisa
                </p>
              </div>

              <div className="scroll-reveal group bg-[#1a1a1a] rounded-xl p-5 md:p-6 border border-[#FBBF24]/20 hover:border-[#FBBF24] transition-all duration-300 hover:shadow-xl hover:shadow-[#FBBF24]/20 hover:-translate-y-2">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-[#FBBF24]/10 rounded-lg flex items-center justify-center mb-3 md:mb-4 group-hover:bg-[#FBBF24] transition-colors duration-300">
                  <svg
                    className="w-6 h-6 md:w-8 md:h-8 text-[#FBBF24] group-hover:text-black transition-colors duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-2 leading-snug">
                  Instalação de Cerca Elétrica
                </h3>
                <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                  Instalação de cerca elétrica para segurança residencial e
                  comercial
                </p>
              </div>

              {/* Service Card 8 */}
              <div className="scroll-reveal group bg-[#1a1a1a] rounded-xl p-5 md:p-6 border border-[#FBBF24]/20 hover:border-[#FBBF24] transition-all duration-300 hover:shadow-xl hover:shadow-[#FBBF24]/20 hover:-translate-y-2">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-[#FBBF24]/10 rounded-lg flex items-center justify-center mb-3 md:mb-4 group-hover:bg-[#FBBF24] transition-colors duration-300">
                  <svg
                    className="w-6 h-6 md:w-8 md:h-8 text-[#FBBF24] group-hover:text-black transition-colors duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                    />
                  </svg>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-2 leading-snug">
                  Instalação de Alarmes
                </h3>
                <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                  Instalação e manutenção de sistemas de alarme para sua
                  segurança
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="sobre"
          className="py-16 md:py-20 px-4 bg-linear-to-b from-[#0a0a0a] to-[#1a1a1a]"
        >
          <div className="container mx-auto max-w-7xl">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6 leading-tight">
                  Sobre <span className="text-[#FBBF24]">Luís Renato</span>
                </h2>
                <div className="space-y-3 md:space-y-4 text-base sm:text-lg text-gray-300 leading-relaxed">
                  <p>
                    Profissional qualificado em serviços elétricos, atendendo
                    São João Nepomuceno e região com excelência e
                    comprometimento.
                  </p>
                  <p>
                    Com anos de experiência no mercado, oferecemos soluções
                    completas em instalações elétricas, sempre priorizando a
                    segurança e satisfação dos nossos clientes.
                  </p>
                  <p>
                    Nosso trabalho segue rigorosamente as normas técnicas
                    brasileiras (NBR) e as especificações da Energisa,
                    garantindo qualidade e conformidade em cada projeto.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#FBBF24]/10 rounded-lg flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-[#FBBF24]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-semibold">
                        Qualidade Garantida
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#FBBF24]/10 rounded-lg flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-[#FBBF24]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-semibold">
                        Atendimento Rápido
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="w-full h-96 bg-linear-to-br from-[#FBBF24]/20 to-[#1a1a1a] rounded-2xl border border-[#FBBF24]/30 flex items-center justify-center">
                  <LightningIcon className="w-32 h-32 text-[#FBBF24]/40" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contato" className="py-16 md:py-20 px-4 bg-[#1a1a1a]">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6 leading-tight">
              Entre em <span className="text-[#FBBF24]">Contato</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 md:mb-8 max-w-2xl mx-auto leading-relaxed px-2">
              Precisa de um eletricista profissional? Entre em contato pelo
              WhatsApp e solicite seu orçamento sem compromisso!
            </p>

            <div className="mb-8 md:mb-12">
              <WhatsAppButton
                size="large"
                message="Olá! Gostaria de solicitar um orçamento para serviços elétricos."
              />
            </div>

            <div className="bg-[#0a0a0a] rounded-2xl p-6 md:p-8 border border-[#FBBF24]/20">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 md:mb-6 leading-tight">
                Área de Atendimento
              </h3>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                <span className="text-[#FBBF24] font-semibold">
                  São João Nepomuceno
                </span>{" "}
                e região
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0a0a0a] border-t border-[#FBBF24]/20 py-8 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <LightningIcon className="w-6 h-6 text-[#FBBF24]" />
              <span className="text-white font-semibold">
                Luís Renato - Eletricista
              </span>
            </div>
            <div className="text-gray-400 text-sm text-center">
              <p>
                &copy; {new Date().getFullYear()} Luís Renato. Todos os direitos
                reservados.
              </p>
            </div>
            <div className="flex gap-4">
              <a
                href="https://wa.me/5532999172054"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#FBBF24] transition-colors"
                aria-label="WhatsApp"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
      <ScrollReveal />
    </div>
  );
}
