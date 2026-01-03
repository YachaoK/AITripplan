import { createContext, useContext, useState, useEffect } from 'react';

const PlanningContext = createContext();

export const usePlanning = () => {
  const context = useContext(PlanningContext);
  if (!context) {
    throw new Error('usePlanning must be used within PlanningProvider');
  }
  return context;
};

export const PlanningProvider = ({ children }) => {
  const [preferences, setPreferences] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [myTrips, setMyTrips] = useState({
    ongoing: [],
    booked: [],
    history: []
  });

  // 从localStorage加载数据
  useEffect(() => {
    const savedPreferences = localStorage.getItem('travelPreferences');
    const savedTrips = localStorage.getItem('myTrips');
    
    if (savedPreferences) {
      setPreferences(JSON.parse(savedPreferences));
    }
    
    if (savedTrips) {
      setMyTrips(JSON.parse(savedTrips));
    }
  }, []);

  // 保存偏好设置
  const savePreferences = (prefs) => {
    setPreferences(prefs);
    localStorage.setItem('travelPreferences', JSON.stringify(prefs));
  };

  // 保存行程
  const saveTrip = (trip) => {
    const updatedTrips = {
      ...myTrips,
      ongoing: [...myTrips.ongoing, trip]
    };
    setMyTrips(updatedTrips);
    localStorage.setItem('myTrips', JSON.stringify(updatedTrips));
  };

  // 更新行程状态
  const updateTripStatus = (tripId, newStatus) => {
    const trip = [...myTrips.ongoing, ...myTrips.booked, ...myTrips.history]
      .find(t => t.id === tripId);
    
    if (!trip) return;

    // 从原状态中移除
    let updatedTrips = { ...myTrips };
    updatedTrips.ongoing = updatedTrips.ongoing.filter(t => t.id !== tripId);
    updatedTrips.booked = updatedTrips.booked.filter(t => t.id !== tripId);
    updatedTrips.history = updatedTrips.history.filter(t => t.id !== tripId);

    // 添加到新状态
    const updatedTrip = { ...trip, status: newStatus };
    if (newStatus === '进行中') {
      updatedTrips.ongoing.push(updatedTrip);
    } else if (newStatus === '已预定') {
      updatedTrips.booked.push(updatedTrip);
    } else if (newStatus === '已完成') {
      updatedTrips.history.push(updatedTrip);
    }

    setMyTrips(updatedTrips);
    localStorage.setItem('myTrips', JSON.stringify(updatedTrips));
  };

  const value = {
    preferences,
    selectedPlan,
    myTrips,
    savePreferences,
    setSelectedPlan,
    saveTrip,
    updateTripStatus
  };

  return (
    <PlanningContext.Provider value={value}>
      {children}
    </PlanningContext.Provider>
  );
};

