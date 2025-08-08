import React, { useState } from 'react';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import DashboardView from './components/Dashboard/DashboardView';
import './styles/globals.css';

const App: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const renderContent = () => {
    switch (activeMenu) {
              case 'dashboard':
          return <DashboardView onNavigate={setActiveMenu} />;
      case 'total-analysis':
        return (
          <div className="coming-soon">
            <h2>📊 종합 인건비 분석</h2>
            <p>곧 출시됩니다!</p>
          </div>
        );
      case 'direct-analysis':
        return (
          <div className="coming-soon">
            <h2>👥 직접 인건비 분석</h2>
            <p>곧 출시됩니다!</p>
          </div>
        );
      case 'indirect-analysis':
        return (
          <div className="coming-soon">
            <h2>🏢 간접 인건비 분석</h2>
            <p>곧 출시됩니다!</p>
          </div>
        );
      case 'insurance-calc':
        return (
          <div className="coming-soon">
            <h2>🧮 4대보험 계산기</h2>
            <p>곧 출시됩니다!</p>
          </div>
        );
      case 'ai-prediction':
        return (
          <div className="coming-soon">
            <h2>🤖 AI 전문분석예측</h2>
            <p>곧 출시됩니다!</p>
          </div>
        );
      case 'upload-management':
        return (
          <div className="coming-soon">
            <h2>📤 통합업로드 관리</h2>
            <p>곧 출시됩니다!</p>
          </div>
        );
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
      <div className="main-content">
        <Header activeMenu={activeMenu} />
        <main className="content-area">
          {renderContent()}
        </main>
      </div>

      <style jsx>{`
        .app-container {
          display: flex;
          height: 100vh;
          background: var(--bg-primary);
        }

        .main-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .content-area {
          flex: 1;
          overflow-y: auto;
        }

        .coming-soon {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          text-align: center;
          background: var(--bg-card);
          margin: 32px;
          border-radius: 20px;
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
        }

        .coming-soon h2 {
          font-size: 48px;
          margin-bottom: 16px;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .coming-soon p {
          font-size: 18px;
          color: var(--text-secondary);
        }
      `}</style>
    </div>
  );
};

export default App;

