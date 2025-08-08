import React from 'react';
import { TrendingUp, TrendingDown, ArrowUpRight } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: React.ReactNode;
  color: string;
  subtitle?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ 
  title, value, change, trend, icon, color, subtitle 
}) => {
  return (
    <div className="stats-card">
      <div className="card-background" style={{ background: `linear-gradient(135deg, ${color}08 0%, ${color}02 100%)` }} />
      
      <div className="card-header">
        <div className="title-section">
          <h3 className="card-title">{title}</h3>
          {subtitle && <p className="card-subtitle">{subtitle}</p>}
        </div>
        <div className="icon-container" style={{ background: `linear-gradient(135deg, ${color} 0%, ${color}CC 100%)` }}>
          {icon}
        </div>
      </div>
      
      <div className="card-content">
        <div className="value-section">
          <h2 className="card-value">{value}</h2>
          <div className={`trend-indicator ${trend}`}>
            {trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            <span>{change}</span>
          </div>
        </div>
      </div>

      <div className="card-action">
        <button className="view-details">
          <span>자세히 보기</span>
          <ArrowUpRight size={16} />
        </button>
      </div>

      <style jsx>{`
        .stats-card {
          background: var(--bg-card);
          border-radius: 16px;
          padding: 24px;
          border: 1px solid var(--border);
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          backdrop-filter: blur(20px);
          cursor: pointer;
        }

        .stats-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
          border-color: rgba(245, 80, 0, 0.2);
        }

        .card-background {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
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

        .title-section {
          flex: 1;
        }

        .card-title {
          font-size: 15px;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 4px;
        }

        .card-subtitle {
          font-size: 13px;
          color: var(--text-muted);
        }

        .icon-container {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 22px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
        }

        .card-content {
          position: relative;
          z-index: 1;
          margin-bottom: 16px;
        }

        .value-section {
          display: flex;
          align-items: flex-end;
          gap: 12px;
        }

        .card-value {
          font-size: 28px;
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1.1;
          flex: 1;
        }

        .trend-indicator {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 6px 10px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
        }

        .trend-indicator.up {
          background: rgba(34, 197, 94, 0.1);
          color: #16a34a;
        }

        .trend-indicator.down {
          background: rgba(239, 68, 68, 0.1);
          color: #dc2626;
        }

        .card-action {
          position: relative;
          z-index: 1;
        }

        .view-details {
          display: flex;
          align-items: center;
          gap: 6px;
          background: none;
          border: none;
          color: var(--primary);
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          opacity: 0.8;
        }

        .view-details:hover {
          opacity: 1;
          transform: translateX(2px);
        }
      `}</style>
    </div>
  );
};

export default StatsCard;