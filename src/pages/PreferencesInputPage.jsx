import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './PreferencesInputPage.css';

const DESTINATIONS = [
  '泰国', '日本', '韩国', '新加坡', '马来西亚', 
  '越南', '格鲁吉亚', '土耳其', '冰岛', '瑞士'
];

const INTERESTS = [
  { id: 'food', label: '美食', icon: '🍜' },
  { id: 'adventure', label: '探险', icon: '🏔️' },
  { id: 'shopping', label: '购物', icon: '🛍️' },
  { id: 'family', label: '亲子', icon: '👨‍👩‍👧' },
  { id: 'culture', label: '文化', icon: '🏛️' },
  { id: 'honeymoon', label: '蜜月', icon: '🏖️' },
  { id: 'nature', label: '自然', icon: '🌲' },
  { id: 'nightlife', label: '夜生活', icon: '🌃' }
];

function PreferencesInputPage() {
  const navigate = useNavigate();
  const [selectedDestinations, setSelectedDestinations] = useState([]);
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [days, setDays] = useState(5);
  const [budget, setBudget] = useState(5000);
  const [showMoreDestinations, setShowMoreDestinations] = useState(false);
  const [customDestination, setCustomDestination] = useState('');

  const handleDestinationToggle = (dest) => {
    if (selectedDestinations.includes(dest)) {
      setSelectedDestinations(selectedDestinations.filter(d => d !== dest));
    } else if (selectedDestinations.length < 3) {
      setSelectedDestinations([...selectedDestinations, dest]);
    }
  };

  const handleAddCustomDestination = () => {
    const trimmed = customDestination.trim();
    if (trimmed && !selectedDestinations.includes(trimmed) && selectedDestinations.length < 3) {
      setSelectedDestinations([...selectedDestinations, trimmed]);
      setCustomDestination('');
      setShowMoreDestinations(false);
    }
  };

  const handleInterestToggle = (interestId) => {
    if (selectedInterests.includes(interestId)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interestId));
    } else {
      setSelectedInterests([...selectedInterests, interestId]);
    }
  };

  const handleSubmit = () => {
    if (selectedDestinations.length === 0) {
      alert('请至少选择一个目的地');
      return;
    }
    if (selectedInterests.length === 0) {
      alert('请至少选择一个兴趣标签');
      return;
    }
    
    // 保存数据并跳转
    const preferences = {
      destinations: selectedDestinations,
      interests: selectedInterests,
      days,
      budget
    };
    
    localStorage.setItem('travelPreferences', JSON.stringify(preferences));
    navigate('/planning/plans');
  };

  return (
    <div className="preferences-page">
      <div className="preferences-container">
        <div className="page-header">
          <button className="back-btn" onClick={() => navigate('/planning')}>
            ← 返回
          </button>
          <h1>规划偏好</h1>
          <p>告诉我们你的旅行需求</p>
        </div>

        <div className="form-section">
          <div className="form-group">
            <label>
              <span className="label-text">目的地</span>
              <span className="label-hint">（可选1-3个）</span>
            </label>
            <div className="destination-grid">
              {DESTINATIONS.map(dest => (
                <button
                  key={dest}
                  className={`destination-chip ${selectedDestinations.includes(dest) ? 'active' : ''}`}
                  onClick={() => handleDestinationToggle(dest)}
                  disabled={!selectedDestinations.includes(dest) && selectedDestinations.length >= 3}
                >
                  {dest}
                </button>
              ))}
            </div>
            <div className="more-destinations-section">
              {!showMoreDestinations ? (
                <button
                  className="more-destinations-btn"
                  onClick={() => setShowMoreDestinations(true)}
                  disabled={selectedDestinations.length >= 3}
                >
                  + 更多
                </button>
              ) : (
                <div className="custom-destination-input">
                  <input
                    type="text"
                    placeholder="输入自定义目的地"
                    value={customDestination}
                    onChange={(e) => setCustomDestination(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleAddCustomDestination();
                      }
                    }}
                    className="custom-input"
                    disabled={selectedDestinations.length >= 3}
                  />
                  <button
                    className="add-destination-btn"
                    onClick={handleAddCustomDestination}
                    disabled={!customDestination.trim() || selectedDestinations.length >= 3}
                  >
                    添加
                  </button>
                  <button
                    className="cancel-btn"
                    onClick={() => {
                      setShowMoreDestinations(false);
                      setCustomDestination('');
                    }}
                  >
                    取消
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="form-group">
            <label>
              <span className="label-text">兴趣标签</span>
            </label>
            <div className="interest-grid">
              {INTERESTS.map(interest => (
                <button
                  key={interest.id}
                  className={`interest-chip ${selectedInterests.includes(interest.id) ? 'active' : ''}`}
                  onClick={() => handleInterestToggle(interest.id)}
                >
                  <span className="interest-icon">{interest.icon}</span>
                  <span>{interest.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>
              <span className="label-text">天数</span>
              <span className="label-value">{days} 天</span>
            </label>
            <input
              type="range"
              min="1"
              max="30"
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
              className="slider"
            />
            <div className="slider-labels">
              <span>1天</span>
              <span>30天</span>
            </div>
          </div>

          <div className="form-group">
            <label>
              <span className="label-text">预算</span>
              <span className="label-value">¥{budget.toLocaleString()}</span>
            </label>
            <input
              type="range"
              min="1000"
              max="50000"
              step="500"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="slider"
            />
            <div className="slider-labels">
              <span>¥1,000</span>
              <span>¥50,000</span>
            </div>
            <input
              type="number"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="budget-input"
              min="1000"
              max="50000"
            />
          </div>
        </div>

        <button 
          className="submit-btn"
          onClick={handleSubmit}
          disabled={selectedDestinations.length === 0 || selectedInterests.length === 0}
        >
          生成AI规划方案
        </button>
      </div>
    </div>
  );
}

export default PreferencesInputPage;

