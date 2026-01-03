import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './TripDetailPage.css';

// 模拟的行程数据
const MOCK_TRIP_DATA = {
  'plan-a': {
    title: '泰国5日海岛之旅',
    totalPrice: 12800,
    days: [
      {
        day: 1,
        date: '2024-01-15',
        title: '抵达普吉岛',
        activities: [
          {
            id: 'a1',
            type: '交通',
            title: '接机服务',
            time: '10:00',
            description: '从普吉国际机场接机，送往酒店',
            location: '普吉国际机场',
            price: 200
          },
          {
            id: 'a2',
            type: '酒店',
            title: '希尔顿花园酒店',
            time: '12:00',
            description: '海景房，含早餐，免费WiFi',
            location: '芭东海滩',
            price: 800,
            rating: 4.5,
            reviews: 1234
          },
          {
            id: 'a3',
            type: '景点',
            title: '普吉岛老街',
            time: '15:00',
            description: '探索普吉岛历史悠久的街道，品尝当地小吃',
            location: '普吉镇',
            price: 0,
            rating: 4.3,
            reviews: 856
          },
          {
            id: 'a3-1',
            type: '活动',
            title: '泰式古法按摩',
            time: '16:00',
            description: '享受传统泰式按摩，放松身心',
            location: '普吉镇',
            price: 300,
            rating: 4.6,
            reviews: 1245
          },
          {
            id: 'a3-2',
            type: '活动',
            title: '丛林飞跃',
            time: '17:00',
            description: '在热带雨林中体验刺激的滑索活动',
            location: '普吉岛丛林',
            price: 450,
            rating: 4.7,
            reviews: 1890
          }
        ]
      },
      {
        day: 2,
        date: '2024-01-16',
        title: '斯米兰出海',
        activities: [
          {
            id: 'a4',
            type: '活动',
            title: '斯米兰群岛一日游',
            time: '06:00',
            description: '浮潜、观鱼、沙滩放松',
            location: '斯米兰群岛',
            price: 600,
            rating: 4.8,
            reviews: 2341
          },
          {
            id: 'a5',
            type: '美食',
            title: '芭东夜市',
            time: '19:00',
            description: '品尝地道泰式美食',
            location: '芭东海滩',
            price: 150,
            rating: 4.6,
            reviews: 1890
          }
        ]
      }
    ]
  }
};

function TripDetailPage() {
  const navigate = useNavigate();
  const { planId } = useParams();
  const [tripData, setTripData] = useState(null);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [showReplace, setShowReplace] = useState(false);
  const [draggedActivity, setDraggedActivity] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const [hasDragged, setHasDragged] = useState(false);

  useEffect(() => {
    // 模拟加载数据
    const data = MOCK_TRIP_DATA[planId] || MOCK_TRIP_DATA['plan-a'];
    setTripData(data);
  }, [planId]);

  const handleActivityClick = (activity) => {
    setSelectedActivity(activity);
    setShowReplace(false);
  };

  const handleReplace = () => {
    setShowReplace(true);
  };

  const closeModal = () => {
    setSelectedActivity(null);
    setShowReplace(false);
  };

  // 将时间字符串转换为分钟数（如 "15:00" -> 900）
  const timeToMinutes = (timeStr) => {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
  };

  // 将分钟数转换为时间字符串（如 900 -> "15:00"）
  const minutesToTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
  };

  // 处理拖拽开始
  const handleDragStart = (e, activity, dayIndex, activityIndex) => {
    setDraggedActivity({ activity, dayIndex, activityIndex });
    setHasDragged(false);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', e.target);
    // 添加半透明效果
    e.target.style.opacity = '0.5';
  };

  // 处理拖拽结束
  const handleDragEnd = (e) => {
    e.target.style.opacity = '1';
    // 延迟清除hasDragged，避免拖拽结束后立即触发点击
    setTimeout(() => {
      setHasDragged(false);
    }, 100);
    setDraggedActivity(null);
    setDragOverIndex(null);
  };

  // 处理拖拽悬停
  const handleDragOver = (e, dayIndex, activityIndex) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (draggedActivity && (draggedActivity.dayIndex !== dayIndex || draggedActivity.activityIndex !== activityIndex)) {
      setDragOverIndex({ dayIndex, activityIndex });
    }
  };

  // 处理拖拽离开
  const handleDragLeave = (e) => {
    // 只有在真正离开整个区域时才清除
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setDragOverIndex(null);
    }
  };

  // 处理放置
  const handleDrop = (e, targetDayIndex, targetActivityIndex) => {
    e.preventDefault();
    setHasDragged(true);
    
    if (!draggedActivity) return;

    const { activity: draggedItem, dayIndex: sourceDayIndex, activityIndex: sourceActivityIndex } = draggedActivity;

    // 如果是同一天内的拖拽
    if (sourceDayIndex === targetDayIndex) {
      const newDays = [...tripData.days];
      const day = newDays[sourceDayIndex];
      const activities = [...day.activities];

      // 移除拖拽的项目
      activities.splice(sourceActivityIndex, 1);

      // 计算目标位置（如果拖拽到后面，需要调整索引）
      let targetIndex = targetActivityIndex;
      if (sourceActivityIndex < targetActivityIndex) {
        targetIndex = targetActivityIndex - 1;
      }

      // 插入到新位置
      activities.splice(targetIndex, 0, draggedItem);

      // 重新计算时间：基于第一个活动的时间，每个活动间隔1小时
      const firstActivityTime = timeToMinutes(activities[0].time);
      activities.forEach((act, index) => {
        act.time = minutesToTime(firstActivityTime + index * 60);
      });

      day.activities = activities;
      newDays[sourceDayIndex] = day;

      setTripData({ ...tripData, days: newDays });
    }

    setDraggedActivity(null);
    setDragOverIndex(null);
  };

  if (!tripData) {
    return <div className="loading">加载中...</div>;
  }

  return (
    <div className="trip-detail-page">
      <div className="trip-detail-container">
        {/* 行程概览 */}
        <div className="trip-overview">
          <button className="back-btn" onClick={() => navigate('/planning/plans')}>
            ← 返回方案列表
          </button>
          <div className="overview-content">
            <div className="overview-info">
              <h1>{tripData.title}</h1>
              <div className="total-price">
                <span className="price-label">总价</span>
                <span className="price-value">¥{tripData.totalPrice.toLocaleString()}</span>
              </div>
            </div>
            <div className="overview-actions">
              <button className="action-btn">💾 保存</button>
              <button className="action-btn">🔗 分享</button>
              <button className="action-btn">📋 复制</button>
            </div>
          </div>
        </div>

        {/* 每日行程时间轴 */}
        <div className="timeline-container">
          {tripData.days.map((day, dayIndex) => (
            <div key={day.day} className="day-section">
              <div className="day-header">
                <div className="day-number">Day {day.day}</div>
                <div className="day-info">
                  <h3>{day.title}</h3>
                  <span className="day-date">{day.date}</span>
                </div>
              </div>

              <div 
                className="activities-list"
                onDragOver={(e) => {
                  // 允许在列表容器上拖拽
                  if (draggedActivity && draggedActivity.dayIndex === dayIndex) {
                    e.preventDefault();
                  }
                }}
              >
                {day.activities.map((activity, actIndex) => {
                  const isDragging = draggedActivity?.activity.id === activity.id && 
                                     draggedActivity?.dayIndex === dayIndex &&
                                     draggedActivity?.activityIndex === actIndex;
                  const isDragOver = dragOverIndex?.dayIndex === dayIndex && 
                                     dragOverIndex?.activityIndex === actIndex;
                  
                  return (
                    <div 
                      key={activity.id} 
                      className={`activity-item ${isDragOver ? 'drag-over' : ''} ${isDragging ? 'dragging' : ''}`}
                      onDragOver={(e) => handleDragOver(e, dayIndex, actIndex)}
                      onDragLeave={handleDragLeave}
                      onDrop={(e) => handleDrop(e, dayIndex, actIndex)}
                    >
                      <div className="activity-connector">
                        {actIndex < day.activities.length - 1 && <div className="connector-line"></div>}
                      </div>
                      <div 
                        className={`activity-card ${activity.type}`}
                        draggable
                        onDragStart={(e) => handleDragStart(e, activity, dayIndex, actIndex)}
                        onDragEnd={handleDragEnd}
                        onClick={(e) => {
                          if (!hasDragged) {
                            handleActivityClick(activity);
                          }
                        }}
                      >
                        <div className="activity-type-badge">{activity.type}</div>
                        <div className="activity-time">{activity.time}</div>
                        <div className="activity-title">{activity.title}</div>
                        {activity.price > 0 && (
                          <div className="activity-price">¥{activity.price}</div>
                        )}
                        {activity.rating && (
                          <div className="activity-rating">
                            ⭐ {activity.rating} ({activity.reviews}条评价)
                          </div>
                        )}
                        <div className="drag-handle">⋮⋮</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 活动详情浮层 */}
      {selectedActivity && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            {!showReplace ? (
              <div className="activity-detail-panel">
                <button className="close-btn" onClick={closeModal}>×</button>
                <div className="detail-header">
                  <span className="detail-type-badge">{selectedActivity.type}</span>
                  <h2>{selectedActivity.title}</h2>
                </div>

                <div className="detail-info">
                  <div className="info-item">
                    <span className="info-label">⏰ 时间</span>
                    <span className="info-value">{selectedActivity.time}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">📍 地址</span>
                    <span className="info-value">{selectedActivity.location}</span>
                  </div>
                  {selectedActivity.price > 0 && (
                    <div className="info-item">
                      <span className="info-label">💰 价格</span>
                      <span className="info-value">¥{selectedActivity.price}</span>
                    </div>
                  )}
                  {selectedActivity.rating && (
                    <div className="info-item">
                      <span className="info-label">⭐ 评分</span>
                      <span className="info-value">
                        {selectedActivity.rating} ({selectedActivity.reviews}条评价)
                      </span>
                    </div>
                  )}
                </div>

                <div className="detail-description">
                  <h3>详情描述</h3>
                  <p>{selectedActivity.description}</p>
                </div>

                <div className="detail-actions">
                  <button className="primary-action-btn">预定/查看详情</button>
                  <button className="replace-btn" onClick={handleReplace}>
                    🔄 智能替换
                  </button>
                </div>
              </div>
            ) : (
              <div className="replace-panel">
                <button className="close-btn" onClick={() => setShowReplace(false)}>← 返回</button>
                <h2>智能替换 - {selectedActivity.title}</h2>
                
                <div className="replace-filters">
                  {selectedActivity.type === '酒店' ? (
                    <>
                      <button className="filter-btn active">景点周边</button>
                      <button className="filter-btn">品牌酒店</button>
                      <button className="filter-btn">体验丰富</button>
                    </>
                  ) : (
                    <>
                      <button className="filter-btn active">换一种类型</button>
                      <button className="filter-btn">保持预算</button>
                      <button className="filter-btn">距离更近</button>
                    </>
                  )}
                </div>

                <div className="replace-options">
                  <h3>AI推荐的最佳备选</h3>
                  {selectedActivity.type === '酒店' ? (
                    <>
                      <div className="replace-option-card">
                        <div className="option-title">叶普门他泳池别墅</div>
                        <div className="option-info">⭐ 4.7 | ¥850/晚 | 距离景点500m</div>
                        <div className="option-highlight">特色：私人泳池，海景房</div>
                      </div>
                      <div className="replace-option-card">
                        <div className="option-title">普吉岛海滨酒店</div>
                        <div className="option-info">⭐ 4.6 | ¥750/晚 | 距离景点800m</div>
                        <div className="option-highlight">特色：直接海滩，性价比高</div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="replace-option-card">
                        <div className="option-title">PP岛、情人沙滩一日游</div>
                        <div className="option-info">⭐ 4.5 | ¥550 | 更近，不用早起</div>
                        <div className="option-highlight">特色：距离更近，时间更灵活</div>
                      </div>
                      <div className="replace-option-card">
                        <div className="option-title">皇帝岛浮潜之旅</div>
                        <div className="option-info">⭐ 4.4 | ¥480 | 适合家庭</div>
                        <div className="option-highlight">特色：适合亲子，行程轻松</div>
                      </div>
                    </>
                  )}
                </div>

                <button className="replace-confirm-btn">确认替换</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default TripDetailPage;

