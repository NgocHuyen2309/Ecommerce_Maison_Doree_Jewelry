import React from 'react';
import './Templates.css';

const Templates = () => {
  return (
    <main className="Templates-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1 className="page-title">Free <em>Templates</em></h1>
          <p className="page-subtitle">
            Discover our latest collection of free HTML CSS templates from TemplateMo
          </p>
        </div>
      </section>
      
      {/* Templates Grid */}
      <section className="templates-section">
        <div className="container">
          <div className="templates-grid">
            <a href="https://templatemo.com/tm-610-aurum-gold" target="_blank" rel="noreferrer" className="template-card">
              <div className="template-image">
                <img src="https://templatemo.com/thumbnails-360/tm-610-aurum-gold.jpg" alt="Aurum Gold Template" />
              </div>
              <div className="template-content">
                <p className="template-number">No. 610</p>
                <h3 className="template-name">Aurum Gold</h3>
                <p className="template-desc">Luxurious dark-themed template for gold investment companies and precious metals dealers.</p>
              </div>
            </a>
            
            <a href="https://templatemo.com/tm-609-crypto-vault" target="_blank" rel="noreferrer" className="template-card">
              <div className="template-image">
                <img src="https://templatemo.com/thumbnails-360/tm-609-crypto-vault.jpg" alt="Crypto Vault Template" />
              </div>
              <div className="template-content">
                <p className="template-number">No. 609</p>
                <h3 className="template-name">Crypto Vault</h3>
                <p className="template-desc">Sophisticated crypto trading dashboard with Graphite & Copper color scheme.</p>
              </div>
            </a>
            
            <a href="https://templatemo.com/tm-608-daynight-admin" target="_blank" rel="noreferrer" className="template-card">
              <div className="template-image">
                <img src="https://templatemo.com/thumbnails-360/tm-608-daynight-admin.jpg" alt="Daynight Admin Template" />
              </div>
              <div className="template-content">
                <p className="template-number">No. 608</p>
                <h3 className="template-name">Daynight Admin</h3>
                <p className="template-desc">Clean, flat dashboard template featuring dual theme modes - Snow and Carbon editions.</p>
              </div>
            </a>
            
            <a href="https://templatemo.com/tm-607-glass-admin" target="_blank" rel="noreferrer" className="template-card">
              <div className="template-image">
                <img src="https://templatemo.com/thumbnails-360/tm-607-glass-admin.jpg" alt="Glass Admin Template" />
              </div>
              <div className="template-content">
                <p className="template-number">No. 607</p>
                <h3 className="template-name">Glass Admin</h3>
                <p className="template-desc">Modern admin dashboard with stunning glassmorphism effects and 3D tilt animations.</p>
              </div>
            </a>
            
            <a href="https://templatemo.com/tm-606-string-master" target="_blank" rel="noreferrer" className="template-card">
              <div className="template-image">
                <img src="https://templatemo.com/thumbnails-360/tm-606-string-master.jpg" alt="String Master Template" />
              </div>
              <div className="template-content">
                <p className="template-number">No. 606</p>
                <h3 className="template-name">String Master</h3>
                <p className="template-desc">Interactive guitar learning platform template for music educators and instructors.</p>
              </div>
            </a>
            
            <a href="https://templatemo.com/tm-605-xmas-countdown" target="_blank" rel="noreferrer" className="template-card">
              <div className="template-image">
                <img src="https://templatemo.com/thumbnails-360/tm-605-xmas-countdown.jpg" alt="Xmas Countdown Template" />
              </div>
              <div className="template-content">
                <p className="template-number">No. 605</p>
                <h3 className="template-name">Xmas Countdown</h3>
                <p className="template-desc">Modern Christmas countdown with sleek glassmorphism design and dark tech aesthetic.</p>
              </div>
            </a>
            
            <a href="https://templatemo.com/tm-604-christmas-piano" target="_blank" rel="noreferrer" className="template-card">
              <div className="template-image">
                <img src="https://templatemo.com/thumbnails-360/tm-604-christmas-piano.jpg" alt="Christmas Piano Template" />
              </div>
              <div className="template-content">
                <p className="template-number">No. 604</p>
                <h3 className="template-name">Christmas Piano</h3>
                <p className="template-desc">Festive single-page template featuring an interactive mini piano with Web Audio API.</p>
              </div>
            </a>
            
            <a href="https://templatemo.com/tm-603-nexaverse" target="_blank" rel="noreferrer" className="template-card">
              <div className="template-image">
                <img src="https://templatemo.com/thumbnails-360/tm-603-nexaverse.jpg" alt="Nexaverse Template" />
              </div>
              <div className="template-content">
                <p className="template-number">No. 603</p>
                <h3 className="template-name">Nexaverse</h3>
                <p className="template-desc">Stunning dark glassmorphism template for digital agencies and tech startups.</p>
              </div>
            </a>
          </div>
          
          <div className="browse-all">
            <a href="https://templatemo.com/page/1" target="_blank" rel="noreferrer" className="browse-link">
              Browse All 600+ Templates
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Templates;
