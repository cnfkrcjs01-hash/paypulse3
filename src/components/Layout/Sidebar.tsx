import React, { useState } from 'react';
import { 
  BarChart3, Calculator, Brain, Upload, 
  Home, TrendingUp, Users, Settings, 
  ChevronLeft, ChevronRight, Database 
} from 'lucide-react';

interface SidebarProps {
  activeMenu: string;
  setActiveMenu: (menu: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeMenu, setActiveMenu }) => {
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: '대시보드', icon: Home },
    { 
      id: 'analysis', 
      label: '급여 데이터 관리', 
      icon: Database,
      subItems: [
        { id: 'total-analysis', label: '종합 인건비 분석', icon: BarChart3 },
        { id: 'direct-analysis', label: '직접 인건비 분석', icon: TrendingUp },
        { id: 'indirect-analysis', label: '간접 인건비 분석', icon: Users },
      ]
    },
    { id: 'insurance-calc', label: '4대보험 계산기', icon: Calculator },
    { id: 'ai-prediction', label: 'AI 전문분석예측', icon: Brain },
    { id: 'upload-management', label: '통합업로드 관리', icon: Upload },
    { id: 'settings', label: '설정', icon: Settings },
  ];

  const [expandedItems, setExpandedItems] = useState<string[]>(['analysis']);

  const toggleExpand = (itemId: string) => {
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="logo-container">
          <div className="logo-icon">
            <span className="logo-emoji">💰</span>
          </div>
          {!collapsed && (
            <div className="logo-text">
              <h2>PayPulse</h2>
              <p>paypulse-analytics</p>
            </div>
          )}
        </div>
        <button 
          className="collapse-btn"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          const hasSubItems = item.subItems && item.subItems.length > 0;
          const isExpanded = expandedItems.includes(item.id);
          
          return (
            <div key={item.id} className="nav-group">
              <button
                className={`nav-item ${activeMenu === item.id ? 'active' : ''} ${hasSubItems ? 'has-subitems' : ''}`}
                onClick={() => {
                  if (hasSubItems) {
                    toggleExpand(item.id);
                  } else {
                    setActiveMenu(item.id);
                  }
                }}
              >
                <div className="nav-icon">
                  <IconComponent size={20} />
                </div>
                {!collapsed && (
                  <>
                    <span className="nav-label">{item.label}</span>
                    {hasSubItems && (
                      <ChevronRight 
                        size={16} 
                        className={`expand-icon ${isExpanded ? 'expanded' : ''}`}
                      />
                    )}
                  </>
                )}
                {activeMenu === item.id && <div className="active-indicator" />}
              </button>
              
              {hasSubItems && isExpanded && !collapsed && (
                <div className="subitems">
                  {item.subItems.map((subItem) => {
                    const SubIconComponent = subItem.icon;
                    return (
                      <button
                        key={subItem.id}
                        className={`nav-item subitem ${activeMenu === subItem.id ? 'active' : ''}`}
                        onClick={() => setActiveMenu(subItem.id)}
                      >
                        <div className="nav-icon">
                          <SubIconComponent size={18} />
                        </div>
                        <span className="nav-label">{subItem.label}</span>
                        {activeMenu === subItem.id && <div className="active-indicator" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        {!collapsed && (
          <div className="user-info">
            <div className="user-avatar">원</div>
            <div className="user-details">
              <span className="user-name">원이님</span>
              <span className="user-role">인사팀 급여파트</span>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .sidebar {
          width: 280px;
          height: 100vh;
          background: linear-gradient(180deg, var(--sidebar-bg) 0%, var(--sidebar-bg-light) 100%);
          display: flex;
          flex-direction: column;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          border-right: 1px solid rgba(255, 255, 255, 0.1);
          position: relative;
        }

        .sidebar.collapsed {
          width: 72px;
        }

        .sidebar::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(245, 80, 0, 0.02) 0%, transparent 50%);
          pointer-events: none;
        }

        .sidebar-header {
          padding: 20px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo-container {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo-icon {
          width: 40px;
          height: 40px;
          background: var(--gradient-primary);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          box-shadow: 0 4px 12px rgba(245, 80, 0, 0.3);
        }

        .logo-emoji {
          filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.2));
        }

        .logo-text h2 {
          font-size: 18px;
          font-weight: 700;
          color: var(--sidebar-text);
          margin-bottom: 2px;
        }

        .logo-text p {
          font-size: 11px;
          color: var(--sidebar-text-muted);
          font-weight: 400;
        }

        .collapse-btn {
          background: none;
          border: none;
          padding: 6px;
          border-radius: 6px;
          color: var(--sidebar-text-muted);
          cursor: pointer;
          transition: all 0.2s;
        }

        .collapse-btn:hover {
          background: var(--sidebar-hover);
          color: var(--sidebar-text);
        }

        .sidebar-nav {
          flex: 1;
          padding: 16px 0;
          overflow-y: auto;
        }

        .nav-group {
          margin-bottom: 4px;
        }

        .nav-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 20px;
          border: none;
          background: none;
          cursor: pointer;
          transition: all 0.2s;
          position: relative;
          font-size: 14px;
          font-weight: 500;
          color: var(--sidebar-text-muted);
          text-align: left;
        }

        .nav-item:hover {
          background: var(--sidebar-hover);
          color: var(--sidebar-text);
        }

        .nav-item.active {
          background: var(--sidebar-active);
          color: var(--primary-light);
        }

        .nav-item.subitem {
          padding-left: 52px;
          font-size: 13px;
          color: var(--sidebar-text-muted);
        }

        .nav-item.subitem:hover {
          color: var(--sidebar-text);
        }

        .nav-item.subitem.active {
          color: var(--primary-light);
          background: rgba(245, 80, 0, 0.2);
        }

        .nav-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 20px;
        }

        .nav-label {
          flex: 1;
          text-align: left;
        }

        .expand-icon {
          transition: transform 0.2s;
        }

        .expand-icon.expanded {
          transform: rotate(90deg);
        }

        .active-indicator {
          position: absolute;
          right: 0;
          top: 0;
          bottom: 0;
          width: 3px;
          background: var(--gradient-primary);
          border-radius: 2px 0 0 2px;
        }

        .subitems {
          background: rgba(0, 0, 0, 0.1);
          border-radius: 0 0 8px 8px;
          margin: 0 8px 8px 8px;
        }

        .sidebar-footer {
          padding: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .user-avatar {
          width: 36px;
          height: 36px;
          background: var(--gradient-primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
          font-size: 14px;
        }

        .user-details {
          flex: 1;
        }

        .user-name {
          display: block;
          font-size: 14px;
          font-weight: 600;
          color: var(--sidebar-text);
          margin-bottom: 2px;
        }

        .user-role {
          font-size: 12px;
          color: var(--sidebar-text-muted);
        }
      `}</style>
    </div>
  );
};

export default Sidebar;