import React from 'react';
import { 
  BarChart3, Calculator, Brain, Upload, 
  TrendingUp, Users, ArrowRight, Sparkles,
  PieChart, Activity, Target, FileText,
  Database, Settings, Zap
} from 'lucide-react';

interface DashboardViewProps {
  onNavigate?: (menuId: string) => void;
}

const DashboardView: React.FC<DashboardViewProps> = ({ onNavigate }) => {
  const sectionCards = [
    {
      id: 'total-analysis',
      title: '종합 인건비 분석',
      subtitle: '전체 조직의 인건비 구조를 한눈에',
      description: '직접비와 간접비를 통합하여 조직 전체의 인건비 현황과 트렌드를 실시간으로 분석합니다.',
      icon: <BarChart3 size={32} />,
      color: '#F55000',
      gradient: 'linear-gradient(135deg, #F55000 0%, #FF6B1A 100%)',
      stats: '₩2.8억 / 월',
      change: '+12.5%'
    },
    {
      id: 'direct-analysis',
      title: '직접 인건비 분석',
      subtitle: '생산활동 직결 인건비 최적화',
      description: '생산직, 영업직 등 직접 수익 창출에 관여하는 인력의 인건비 효율성을 분석합니다.',
      icon: <TrendingUp size={32} />,
      color: '#FFAA00',
      gradient: 'linear-gradient(135deg, #FFAA00 0%, #FFBB33 100%)',
      stats: '₩1.9억 / 월',
      change: '+8.3%'
    },
    {
      id: 'indirect-analysis',
      title: '간접 인건비 분석',
      subtitle: '관리업무 인건비 효율성 진단',
      description: '관리직, 지원부서 등 간접 업무 담당 인력의 인건비 구조와 최적화 방안을 제시합니다.',
      icon: <Users size={32} />,
      color: '#55474A',
      gradient: 'linear-gradient(135deg, #55474A 0%, #6B5B5E 100%)',
      stats: '₩9,220만 / 월',
      change: '+15.7%'
    },
    {
      id: 'insurance-calc',
      title: '4대보험 계산기',
      subtitle: '정확한 사회보험료 시뮬레이션',
      description: '국민연금, 건강보험, 고용보험, 산재보험의 정확한 계산과 다양한 시나리오 분석이 가능합니다.',
      icon: <Calculator size={32} />,
      color: '#6366F1',
      gradient: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
      stats: '₩2,847만 / 월',
      change: '+5.2%'
    },
    {
      id: 'ai-prediction',
      title: 'AI 전문분석예측',
      subtitle: '머신러닝 기반 인건비 최적화',
      description: '과거 데이터를 기반으로 미래 인건비를 예측하고 조직 운영의 최적화 방안을 제안합니다.',
      icon: <Brain size={32} />,
      color: '#EC4899',
      gradient: 'linear-gradient(135deg, #EC4899 0%, #F472B6 100%)',
      stats: '예측 정확도 94%',
      change: '향상'
    },
    {
      id: 'upload-management',
      title: '통합업로드 관리',
      subtitle: '급여 데이터 통합 관리 시스템',
      description: '다양한 형태의 급여 데이터를 업로드하고 표준화하여 분석에 활용할 수 있도록 관리합니다.',
      icon: <Upload size={32} />,
      color: '#10B981',
      gradient: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
      stats: '1,247건 처리완료',
      change: '실시간 동기화'
    }
  ];

  const quickStats = [
    { label: '전체 직원 수', value: '247명', icon: <Users size={20} /> },
    { label: '이번 달 분석', value: '12건', icon: <Activity size={20} /> },
    { label: 'AI 인사이트', value: '8개', icon: <Sparkles size={20} /> },
    { label: '데이터 업로드', value: '실시간', icon: <Database size={20} /> }
  ];

  const handleNavigate = (menuId: string) => {
    if (onNavigate) {
      onNavigate(menuId);
    }
  };

  return (
    <div className="dashboard-container">
      {/* Welcome Header */}
      <div className="welcome-section">
        <div className="welcome-content">
          <div className="welcome-text">
            <h1 className="welcome-title">
              안녕하세요, 원이님! 👋
            </h1>
            <p className="welcome-subtitle">
              PayPulse에서 인건비 분석의 새로운 차원을 경험해보세요. 
              각 섹션을 클릭하여 상세 분석을 시작할 수 있습니다.
            </p>
          </div>
          <div className="quick-stats">
            {quickStats.map((stat, index) => (
              <div key={index} className="quick-stat-item">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-content">
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section Cards Grid */}
      <div className="sections-grid">
        {sectionCards.map((section) => (
          <div 
            key={section.id}
            className="section-card"
            onClick={() => handleNavigate(section.id)}
          >
            <div className="card-background" style={{ background: section.gradient }} />
            
            <div className="card-header">
              <div className="icon-container" style={{ background: section.gradient }}>
                {section.icon}
              </div>
              <div className="card-stats">
                <span className="stats-value">{section.stats}</span>
                <span className="stats-change" style={{ color: section.color }}>
                  {section.change}
                </span>
              </div>
            </div>

            <div className="card-content">
              <h3 className="card-title">{section.title}</h3>
              <p className="card-subtitle">{section.subtitle}</p>
              <p className="card-description">{section.description}</p>
            </div>

            <div className="card-action">
              <button className="action-button" style={{ color: section.color }}>
                <span>시작하기</span>
                <ArrowRight size={18} />
              </button>
            </div>

            <div className="hover-effect" style={{ background: `${section.color}10` }} />
          </div>
        ))}
      </div>

      {/* Bottom Action Cards */}
      <div className="action-section">
        <div className="action-card primary-action">
          <div className="action-icon">
            <Zap size={28} />
          </div>
          <div className="action-content">
            <h4>빠른 분석 시작</h4>
            <p>Excel 파일을 업로드하고 즉시 AI 분석을 받아보세요</p>
          </div>
          <button className="action-btn" onClick={() => handleNavigate('upload-management')}>
            업로드하기
          </button>
        </div>

        <div className="action-card secondary-action">
          <div className="action-icon">
            <FileText size={28} />
          </div>
          <div className="action-content">
            <h4>분석 리포트 생성</h4>
            <p>현재 데이터를 기반으로 종합 리포트를 생성합니다</p>
          </div>
          <button className="action-btn" onClick={() => handleNavigate('total-analysis')}>
            리포트 생성
          </button>
        </div>
      </div>

      <style jsx>{`
        .dashboard-container {
          padding: 40px;
          min-height: 100vh;
          background: linear-gradient(135deg, #FAFAFA 0%, #F5F5F5 100%);
        }

        .welcome-section {
          margin-bottom: 48px;
        }

        .welcome-content {
          background: var(--bg-card);
          border-radius: 24px;
          padding: 40px;
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
          backdrop-filter: blur(20px);
          position: relative;
          overflow: hidden;
        }

        .welcome-content::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(245, 80, 0, 0.03) 0%, transparent 50%);
          pointer-events: none;
        }

        .welcome-text {
          position: relative;
          z-index: 1;
          margin-bottom: 32px;
        }

        .welcome-title {
          font-size: 36px;
          font-weight: 800;
          background: linear-gradient(135deg, var(--text-primary) 0%, var(--primary) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 16px;
          line-height: 1.2;
        }

        .welcome-subtitle {
          font-size: 18px;
          color: var(--text-secondary);
          line-height: 1.6;
          max-width: 600px;
          font-weight: 500;
        }

        .quick-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 24px;
          position: relative;
          z-index: 1;
        }

        .quick-stat-item {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px;
          background: rgba(255, 255, 255, 0.7);
          border-radius: 16px;
          border: 1px solid rgba(0, 0, 0, 0.05);
          transition: all 0.3s;
        }

        .quick-stat-item:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow);
          background: rgba(255, 255, 255, 0.9);
        }

        .stat-icon {
          width: 44px;
          height: 44px;
          background: var(--gradient-primary);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .stat-content {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .stat-value {
          font-size: 20px;
          font-weight: 700;
          color: var(--text-primary);
        }

        .stat-label {
          font-size: 14px;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .sections-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
          gap: 24px;
          margin-bottom: 48px;
        }

        .section-card {
          background: var(--bg-card);
          border-radius: 20px;
          padding: 32px;
          border: 1px solid var(--border);
          position: relative;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          backdrop-filter: blur(20px);
          height: 280px;
          display: flex;
          flex-direction: column;
        }

        .section-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
          border-color: rgba(245, 80, 0, 0.2);
        }

        .section-card:hover .hover-effect {
          opacity: 1;
        }

        .card-background {
          position: absolute;
          top: 0;
          right: 0;
          width: 100px;
          height: 100px;
          opacity: 0.05;
          border-radius: 50%;
          filter: blur(20px);
          z-index: 0;
        }

        .hover-effect {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          opacity: 0;
          transition: opacity 0.3s;
          z-index: 0;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
          position: relative;
          z-index: 1;
        }

        .icon-container {
          width: 64px;
          height: 64px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
        }

        .card-stats {
          text-align: right;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .stats-value {
          font-size: 18px;
          font-weight: 700;
          color: var(--text-primary);
        }

        .stats-change {
          font-size: 14px;
          font-weight: 600;
        }

        .card-content {
          flex: 1;
          position: relative;
          z-index: 1;
          margin-bottom: 20px;
        }

        .card-title {
          font-size: 22px;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 8px;
          line-height: 1.3;
        }

        .card-subtitle {
          font-size: 16px;
          color: var(--primary);
          font-weight: 600;
          margin-bottom: 12px;
        }

        .card-description {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.5;
          font-weight: 500;
        }

        .card-action {
          position: relative;
          z-index: 1;
        }

        .action-button {
          display: flex;
          align-items: center;
          gap: 8px;
          background: none;
          border: none;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          opacity: 0.8;
        }

        .action-button:hover {
          opacity: 1;
          transform: translateX(4px);
        }

        .action-section {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 24px;
        }

        .action-card {
          background: var(--bg-card);
          border-radius: 20px;
          padding: 32px;
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          gap: 24px;
          transition: all 0.3s;
          backdrop-filter: blur(20px);
        }

        .action-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }

        .primary-action {
          background: linear-gradient(135deg, rgba(245, 80, 0, 0.05) 0%, rgba(255, 170, 0, 0.05) 100%);
          border-color: rgba(245, 80, 0, 0.2);
        }

        .secondary-action {
          background: linear-gradient(135deg, rgba(85, 71, 74, 0.05) 0%, rgba(107, 91, 94, 0.05) 100%);
          border-color: rgba(85, 71, 74, 0.2);
        }

        .action-icon {
          width: 56px;
          height: 56px;
          background: var(--gradient-primary);
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: var(--shadow-orange);
        }

        .action-content {
          flex: 1;
        }

        .action-content h4 {
          font-size: 18px;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 6px;
        }

        .action-content p {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .action-btn {
          padding: 12px 24px;
          background: var(--gradient-primary);
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .action-btn:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-orange);
        }

        @media (max-width: 1200px) {
          .sections-grid {
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          }
        }

        @media (max-width: 768px) {
          .dashboard-container {
            padding: 24px;
          }
          
          .sections-grid {
            grid-template-columns: 1fr;
          }
          
          .quick-stats {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .action-section {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default DashboardView;