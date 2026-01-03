import { useNavigate } from 'react-router-dom';
import './PlanningHomePage.css';

function PlanningHomePage() {
  const navigate = useNavigate();

  return (
    <div className="planning-home">
      <div className="home-container">
        <div className="home-header">
          <h1 className="home-title">AI智能规划师</h1>
          <p className="home-subtitle">让AI为你定制专属旅行方案</p>
        </div>

        <div className="home-actions">
          <button 
            className="action-btn primary-btn"
            onClick={() => navigate('/planning/preferences')}
          >
            <span className="btn-icon">✨</span>
            <span className="btn-text">
              <strong>新建规划</strong>
              <small>开始你的旅行之旅</small>
            </span>
          </button>

          <button 
            className="action-btn secondary-btn"
            onClick={() => navigate('/planning/my-trips')}
          >
            <span className="btn-icon">📋</span>
            <span className="btn-text">
              <strong>我的规划</strong>
              <small>查看历史行程</small>
            </span>
          </button>
        </div>

        <div className="home-features">
          <div className="feature-item">
            <span className="feature-icon">🎯</span>
            <span className="feature-text">智能推荐</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">💰</span>
            <span className="feature-text">预算控制</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🔀</span>
            <span className="feature-text">灵活替换</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlanningHomePage;

