import React from 'react';
import { Search, Bell, User, Settings, Plus } from 'lucide-react';

interface HeaderProps {
  activeMenu: string;
}

const Header: React.FC<HeaderProps> = ({ activeMenu }) => {
  const getPageTitle = (menu: string) => {
    const titles: Record<string, string> = {
      'dashboard': '대시보드',
      'total-analysis': '종합 인건비 분석',
      'direct-analysis': '직접 인건비 분석',
      'indirect-analysis': '간접 인건비 분석',
      'insurance-calc': '4대보험 계산기',
      'ai-prediction': 'AI 전문분석예측',
      'upload-management': '통합업로드 관리',
      'settings': '설정'
    };
    return titles[menu] || '대시보드';
  };

  const getPageDescription = (menu: string) => {
    const descriptions: Record<string, string> = {
      'dashboard': '실시간 인건비 현황과 AI 인사이트를 한눈에',
      'total-analysis': '전체 조직의 인건비 구조를 종합적으로 분석',
      'direct-analysis': '생산직 인건비의 상세 분석과 최적화',
      'indirect-analysis': '관리직 인건비 효율성 및 배분 분석',
      'insurance-calc': '정확한 4대보험 계산과 시뮬레이션',
      'ai-prediction': '머신러닝 기반 인건비 예측과 최적화',
      'upload-management': '급여 데이터 통합 관리 시스템',
      'settings': '시스템 환경설정 및 사용자 관리'
    };
    return descriptions[menu] || '실시간 인건비 현황과 AI 인사이트를 한눈에';
  };

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <div className="breadcrumb">
            <span className="breadcrumb-item">PayPulse</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">{getPageTitle(activeMenu)}</span>
          </div>
          <h1 className="page-title">{getPageTitle(activeMenu)}</h1>
          <p className="page-description">{getPageDescription(activeMenu)}</p>
        </div>

        <div className="header-right">
          <div className="search-container">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="직원명, 부서명, 급여정보 검색..." 
              className="search-input"
            />
          </div>
          
          <div className="header-actions">
            <button className="action-btn primary-btn">
              <Plus size={18} />
              <span>새 분석</span>
            </button>
            
            <button className="action-btn notification-btn">
              <Bell size={18} />
              <span className="notification-badge">2</span>
            </button>
            
            <button className="action-btn">
              <Settings size={18} />
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .header {
          background: var(--bg-secondary);
          border-bottom: 1px solid var(--border-light);
          padding: 0;
          position: relative;
        }

        .header::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(90deg, rgba(245, 80, 0, 0.02) 0%, transparent 30%);
          pointer-events: none;
        }

        .header-content {
          padding: 24px 32px;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          position: relative;
          z-index: 1;
        }

        .header-left {
          flex: 1;
        }

        .breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
        }

        .breadcrumb-item {
          font-size: 13px;
          color: var(--text-muted);
          font-weight: 500;
        }

        .breadcrumb-separator {
          color: var(--text-muted);
          font-size: 13px;
        }

        .breadcrumb-current {
          font-size: 13px;
          color: var(--primary);
          font-weight: 600;
        }

        .page-title {
          font-size: 28px;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 6px;
          line-height: 1.2;
        }

        .page-description {
          font-size: 15px;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .search-container {
          position: relative;
          width: 340px;
        }

        .search-input {
          width: 100%;
          height: 42px;
          padding: 0 16px 0 46px;
          border: 1.5px solid var(--border);
          border-radius: 10px;
          font-size: 14px;
          background: var(--bg-primary);
          transition: all 0.3s;
          font-weight: 500;
        }

        .search-input:focus {
          outline: none;
          border-color: var(--primary);
          background: var(--bg-secondary);
          box-shadow: 0 0 0 3px rgba(245, 80, 0, 0.08);
        }

        .search-input::placeholder {
          color: var(--text-muted);
        }

        .search-icon {
          position: absolute;
          left: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          height: 42px;
          padding: 0 16px;
          border: 1.5px solid var(--border);
          background: var(--bg-secondary);
          border-radius: 10px;
          cursor: pointer;
          color: var(--text-secondary);
          transition: all 0.3s;
          position: relative;
          font-size: 14px;
          font-weight: 500;
        }

        .action-btn:hover {
          border-color: var(--primary);
          color: var(--primary);
          transform: translateY(-1px);
          box-shadow: var(--shadow);
        }

        .primary-btn {
          background: var(--gradient-primary);
          border-color: var(--primary);
          color: white;
        }

        .primary-btn:hover {
          background: var(--primary-dark);
          border-color: var(--primary-dark);
          color: white;
          box-shadow: var(--shadow-orange);
        }

        .notification-btn {
          position: relative;
        }

        .notification-badge {
          position: absolute;
          top: -6px;
          right: -6px;
          background: var(--accent);
          color: white;
          font-size: 11px;
          font-weight: 700;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid var(--bg-secondary);
        }
      `}</style>
    </header>
  );
};

export default Header;