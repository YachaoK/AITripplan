import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './MyTripsPage.css';

// 模拟的行程数据
const MOCK_TRIPS = {
  ongoing: [
    {
      id: 'trip-1',
      title: '泰国5日海岛之旅',
      destination: '泰国普吉岛',
      days: 5,
      price: 4500,
      startDate: '2024-01-15',
      status: '进行中',
      progress: 60
    }
  ],
  booked: [
    {
      id: 'trip-2',
      title: '日本5日文化美食之旅',
      destination: '日本',
      days: 5,
      price: 7200,
      startDate: '2024-02-10',
      status: '已预定'
    }
  ],
  history: [
    {
      id: 'trip-3',
      title: '格鲁吉亚5日滑雪体验之旅',
      destination: '格鲁吉亚',
      days: 5,
      price: 6800,
      startDate: '2023-12-20',
      endDate: '2023-12-25',
      status: '已完成'
    }
  ]
};

function MyTripsPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('ongoing');

  const handleTripClick = (tripId) => {
    navigate(`/planning/trip-detail/${tripId}`);
  };

  const renderTripCard = (trip) => {
    return (
      <div 
        key={trip.id} 
        className="trip-card"
        onClick={() => handleTripClick(trip.id)}
      >
        <div className="trip-card-header">
          <div className="trip-info">
            <h3 className="trip-title">{trip.title}</h3>
            <div className="trip-meta">
              <span className="trip-destination">📍 {trip.destination}</span>
              <span className="trip-days">📅 {trip.days}天</span>
            </div>
          </div>
          <div className="trip-price">
            <span className="price-label">总价</span>
            <span className="price-value">¥{trip.price.toLocaleString()}</span>
          </div>
        </div>

        <div className="trip-card-body">
          <div className="trip-dates">
            <span>出发日期：{trip.startDate}</span>
            {trip.endDate && <span>结束日期：{trip.endDate}</span>}
          </div>

          {trip.progress !== undefined && (
            <div className="trip-progress">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${trip.progress}%` }}
                ></div>
              </div>
              <span className="progress-text">行程进度 {trip.progress}%</span>
            </div>
          )}

          <div className="trip-status-badge">{trip.status}</div>
        </div>

        <div className="trip-card-actions">
          <button 
            className="card-action-btn"
            onClick={(e) => {
              e.stopPropagation();
              handleTripClick(trip.id);
            }}
          >
            查看详情
          </button>
          <button 
            className="card-action-btn"
            onClick={(e) => e.stopPropagation()}
          >
            {trip.status === '进行中' ? '继续规划' : trip.status === '已预定' ? '查看订单' : '查看回顾'}
          </button>
        </div>
      </div>
    );
  };

  const currentTrips = MOCK_TRIPS[activeTab] || [];

  return (
    <div className="my-trips-page">
      <div className="my-trips-container">
        <div className="page-header">
          <button className="back-btn" onClick={() => navigate('/planning')}>
            ← 返回首页
          </button>
          <h1>我的行程</h1>
          <p>管理你的所有旅行规划</p>
        </div>

        <div className="tabs-container">
          <button 
            className={`tab-btn ${activeTab === 'ongoing' ? 'active' : ''}`}
            onClick={() => setActiveTab('ongoing')}
          >
            进行中
            {MOCK_TRIPS.ongoing.length > 0 && (
              <span className="tab-badge">{MOCK_TRIPS.ongoing.length}</span>
            )}
          </button>
          <button 
            className={`tab-btn ${activeTab === 'booked' ? 'active' : ''}`}
            onClick={() => setActiveTab('booked')}
          >
            已预定
            {MOCK_TRIPS.booked.length > 0 && (
              <span className="tab-badge">{MOCK_TRIPS.booked.length}</span>
            )}
          </button>
          <button 
            className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            历史记录
            {MOCK_TRIPS.history.length > 0 && (
              <span className="tab-badge">{MOCK_TRIPS.history.length}</span>
            )}
          </button>
        </div>

        <div className="trips-list">
          {currentTrips.length > 0 ? (
            currentTrips.map(trip => renderTripCard(trip))
          ) : (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <h3>暂无行程</h3>
              <p>
                {activeTab === 'ongoing' && '还没有进行中的行程，快去创建一个吧！'}
                {activeTab === 'booked' && '还没有已预定的行程'}
                {activeTab === 'history' && '还没有历史记录'}
              </p>
              {activeTab === 'ongoing' && (
                <button 
                  className="create-trip-btn"
                  onClick={() => navigate('/planning/preferences')}
                >
                  新建规划
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MyTripsPage;

