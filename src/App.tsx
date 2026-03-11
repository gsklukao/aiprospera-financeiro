import { Helmet, HelmetProvider } from 'react-helmet-async';
import './App.css';

function App() {
  return (
    <HelmetProvider>
      <div className="app-wrapper">
        <Helmet>
          <title>Primus Planejamento Financeiro | Excelência em Gestão</title>
          <meta name="description" content="Proteja seu patrimônio e planeje seu futuro com a Primus. Especialistas em planejamento financeiro pessoal e empresarial." />
        </Helmet>

        {/* Header/Navigation */}
        <header className="header glass">
          <div className="container nav-container">
            <div className="logo">
              <span className="logo-text">PRIMUS</span>
              <span className="logo-subtext">Planejamento Financeiro</span>
            </div>
            <nav className="nav">
              <ul>
                <li><a href="#inicio">Início</a></li>
                <li><a href="#servicos">Serviços</a></li>
                <li><a href="#sobre">Sobre</a></li>
                <li><a href="#contato" className="btn btn-primary">Falar com Consultor</a></li>
              </ul>
            </nav>
          </div>
        </header>

        <main>
          {/* Hero Section */}
          <section id="inicio" className="hero">
            <div className="container hero-content fade-in">
              <div className="hero-text">
                <h1>Transforme sua <span className="highlight">Segurança Financeira</span> em Realidade</h1>
                <p>Consultoria especializada para quem busca proteção patrimonial, investimentos inteligentes e um futuro tranquilo para a família e negócios.</p>
                <div className="hero-btns">
                  <a href="#contato" className="btn btn-secondary">Quero um Diagnóstico Premium</a>
                  <a href="#servicos" className="btn btn-primary">Conhecer Soluções</a>
                </div>
              </div>
              <div className="hero-visual">
                <div className="hero-image-wrapper">
                  <img src={`${import.meta.env.BASE_URL}hero-image.webp`} alt="Gestão de Patrimônio e Planejamento Financeiro" className="hero-image" />
                </div>
                <div className="floating-badge">
                  <span>+15</span>
                  <small>Anos de Experiência</small>
                </div>
              </div>
            </div>
          </section>

          {/* Seção de Serviços */}
          <section id="servicos" className="services">
            <div className="container">
              <div className="section-header">
                <h2>Soluções Estratégicas</h2>
                <p>Abordagem 360° para todas as fases da sua vida financeira.</p>
              </div>
              <div className="services-grid">
                {[
                  { title: 'Gestão de Patrimônio', icon: '💰', desc: 'Preservação e crescimento do seu capital com estratégias personalizadas.' },
                  { title: 'Planejamento de Aposentadoria', icon: '📈', desc: 'Garanta a manutenção do seu padrão de vida no futuro.' },
                  { title: 'Proteção Familiar', icon: '🛡️', desc: 'Seguros e blindagem patrimonial para o que você mais ama.' },
                  { title: 'Consultoria Empresarial', icon: '🏢', desc: 'Eficiência financeira e sucessão para o seu negócio.' }
                ].map((service, index) => (
                  <div key={index} className="service-card glass">
                    <div className="service-icon">{service.icon}</div>
                    <h3>{service.title}</h3>
                    <p>{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA / SEO Local */}
          <section className="cta-local">
            <div className="container glass cta-inner">
              <h2>Atendimento Especializado na Sua Região</h2>
              <p>Especialistas prontos para te atender presencialmente ou via consultoria digital.</p>
              {/* Exemplo de inserção dinâmica de regiões para SEO */}
              <div className="regions-tag">
                <span>📍 São Paulo</span>
                <span>📍 Rio de Janeiro</span>
                <span>📍 Curitiba</span>
              </div>
              <a href="#contato" className="btn btn-secondary">Agendar Reunião</a>
            </div>
          </section>
        </main>

        <footer className="footer">
          <div className="container footer-grid">
            <div className="footer-brand">
              <div className="logo white">
                <span className="logo-text">PRIMUS</span>
              </div>
              <p>Planejamento financeiro ético e transparente.</p>
            </div>
            <div className="footer-links">
              <h4>Links Rápidos</h4>
              <ul>
                <li><a href="#inicio">Início</a></li>
                <li><a href="#servicos">Serviços</a></li>
                <li><a href="#sobre">Sobre</a></li>
              </ul>
            </div>
            <div className="footer-copy">
              <p>&copy; 2024 Primus Planejamento Financeiro. Todos os direitos reservados.</p>
              <p className="signature">Desenvolvido por <span className="ai-prospera">AiProspera - Soluções</span></p>
            </div>
          </div>
        </footer>
      </div>
    </HelmetProvider>
  );
}

export default App;
