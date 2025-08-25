import React from 'react';
import './App.css';
import ThemeToggle from './ThemeToggle';
import Countdown from './components/Countdown';

function App() {
  return (
    <div className="App">
      <ThemeToggle />
      <header className="App-header">
        <div className="logo-container">
          <img src="/emma-logo.jpg" alt="Emma Tech" className="logo" />
          <h1>Emma Tech</h1>
        </div>
        <p className="tagline">Bazar de Produtos Eletrônicos</p>
        <p className="description">Produtos usados e seminovos com qualidade garantida e preços acessíveis</p>
        <div className="cta-buttons">
          <a href="#services" className="btn btn-primary">Descubra</a>
        </div>
        <div className="header-decoration">
          <div className="floating-element">📱</div>
          <div className="floating-element">💻</div>
          <div className="floating-element">⌚</div>
        </div>
      </header>
      
      <main>
        <section className="hero" id="hero">
          <div className="hero-content">
            <h2>Produtos Eletrônicos com Qualidade Garantida</h2>
            <p>Encontre smartphones, notebooks, tablets e acessórios em excelente estado, com garantia e suporte técnico especializado.</p>
            <Countdown />
          </div>
        </section>

        <section className="services" id="services">
          <h2>Nossas Categorias</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">📱</div>
              <h3>Smartphones</h3>
              <p>iPhones, Samsungs e outras marcas em ótimo estado, com bateria testada e funcionamento garantido</p>
              <div className="service-features">
                <span className="feature-tag">Garantia</span>
                <span className="feature-tag">Testado</span>
                <span className="feature-tag">Original</span>
              </div>
            </div>
            <div className="service-card">
              <div className="service-icon">💻</div>
              <h3>Notebooks</h3>
              <p>Laptops de marcas reconhecidas, revisados e com sistema operacional atualizado</p>
              <div className="service-features">
                <span className="feature-tag">Revisado</span>
                <span className="feature-tag">Atualizado</span>
                <span className="feature-tag">Performance</span>
              </div>
            </div>
            <div className="service-card">
              <div className="service-icon">📱</div>
              <h3>Tablets</h3>
              <p>iPads e tablets Android para trabalho, estudo ou entretenimento</p>
              <div className="service-features">
                <span className="feature-tag">Multiuso</span>
                <span className="feature-tag">Portátil</span>
                <span className="feature-tag">Eficiente</span>
              </div>
            </div>
            <div className="service-card">
              <div className="service-icon">🎧</div>
              <h3>Acessórios</h3>
              <p>Fones, carregadores, capas e outros acessórios originais e compatíveis</p>
              <div className="service-features">
                <span className="feature-tag">Original</span>
                <span className="feature-tag">Compatível</span>
                <span className="feature-tag">Qualidade</span>
              </div>
            </div>
          </div>
        </section>

        <section className="tech-stack" id="diferenciais">
          <h2>Nossos Diferenciais</h2>
          <div className="tech-grid">
            <div className="tech-card">
              <h3>Qualidade Garantida</h3>
              <p>Todos os produtos passam por rigorosa inspeção técnica antes da venda</p>
              <div className="card-decoration">✨</div>
            </div>
            <div className="tech-card">
              <h3>Garantia Estendida</h3>
              <p>Oferecemos garantia adicional além da garantia original do fabricante</p>
              <div className="card-decoration">🛡️</div>
            </div>
            <div className="tech-card">
              <h3>Suporte Técnico</h3>
              <p>Equipe especializada para auxiliar na escolha e manutenção dos produtos</p>
              <div className="card-decoration">🔧</div>
            </div>
            <div className="tech-card">
              <h3>Preços Acessíveis</h3>
              <p>Produtos de qualidade com preços até 50% menores que os novos</p>
              <div className="card-decoration">💰</div>
            </div>
          </div>
        </section>

        <section className="approach" id="como-funciona">
          <h2>Como Funciona</h2>
          <div className="approach-grid">
            <div className="approach-card">
              <div className="step-number">1</div>
              <h3>Seleção Rigorosa</h3>
              <p>Selecionamos apenas produtos em excelente estado e funcionamento</p>
            </div>
            <div className="approach-card">
              <div className="step-number">2</div>
              <h3>Teste Completo</h3>
              <p>Cada produto passa por testes de funcionalidade e bateria</p>
            </div>
            <div className="approach-card">
              <div className="step-number">3</div>
              <h3>Garantia e Suporte</h3>
              <p>Oferecemos garantia estendida e suporte técnico especializado</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
