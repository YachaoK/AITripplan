import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './PlansComparisonPage.css';

// 模拟的AI推荐方案
const MOCK_PLANS = [
  {
    id: 'plan-a',
    title: '泰国5日海岛之旅',
    price: 12800,
    tags: ['高性价比', '亲子友好', '冬日度假首选'],
    highlights: ['斯米兰出海', '芭东夜市', '普吉岛老街', 'SPA体验'],
    description: '适合家庭出游的海岛度假之旅，性价比高，行程轻松'
  },
  {
    id: 'plan-b',
    title: '格鲁吉亚5日滑雪体验之旅',
    price: 15800,
    tags: ['滑雪体验', '异域风情', '性价比高'],
    highlights: ['古多里滑雪场', '第比利斯老城', '酒庄品酒', '硫磺浴'],
    description: '探索高加索地区独特文化，体验世界级滑雪场'
  },
  {
    id: 'plan-c',
    title: '日本5日文化美食之旅',
    price: 14800,
    tags: ['文化深度游', '美食探索', '购物天堂'],
    highlights: ['京都古寺', '大阪美食', '东京购物', '温泉体验'],
    description: '深度体验日本传统文化，品尝地道日式料理'
  }
];

function PlansComparisonPage() {
  const navigate = useNavigate();
  const [preferences, setPreferences] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('travelPreferences');
    if (saved) {
      setPreferences(JSON.parse(saved));
    }
  }, []);

  const handleViewDetails = (planId) => {
    navigate(`/planning/trip-detail/${planId}`);
  };

  return (
    <div className="plans-page">
      <div className="plans-container">
        <div className="page-header">
          <button className="back-btn" onClick={() => navigate('/planning/preferences')}>
            ← 返回
          </button>
          <h1>AI推荐方案</h1>
          <p>为你精心挑选的3个旅行方案</p>
          {preferences && (
            <div className="preference-summary">
              <span>目的地：{preferences.destinations.join('、')}</span>
              <span>天数：{preferences.days}天</span>
              <span>预算：¥{preferences.budget.toLocaleString()}</span>
            </div>
          )}
        </div>

        <div className="plans-grid">
          {MOCK_PLANS.map((plan, index) => (
            <div key={plan.id} className={`plan-card ${index === 0 ? 'featured' : ''}`}>
              <div className="plan-header">
                <div className="plan-badge">方案{String.fromCharCode(65 + index)}</div>
                <h2 className="plan-title">{plan.title}</h2>
              </div>

              <div className="plan-price">
                <span className="price-label">总价</span>
                <span className="price-value">¥{plan.price.toLocaleString()}</span>
              </div>

              <div className="plan-tags">
                {plan.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>

              <div className="plan-highlights">
                <div className="highlights-title">核心景点与体验</div>
                <ul className="highlights-list">
                  {plan.highlights.map((highlight, idx) => (
                    <li key={idx}>
                      <span className="highlight-icon">📍</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="plan-description">
                {plan.description}
              </div>

              <button 
                className="view-details-btn"
                onClick={() => handleViewDetails(plan.id)}
              >
                查看详情
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PlansComparisonPage;

