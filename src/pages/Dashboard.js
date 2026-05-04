import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import KPICard from '../components/KPICard';
import axios from 'axios';
import NotificationModal from '../components/NotificationModal';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { IoSunny, IoMoon } from 'react-icons/io5';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);


const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activeItem, setActiveItem] = useState('panel');
  const [darkMode, setDarkMode] = useState(true);
  
  // El useEffect de redirección ya no es necesario aquí 
  // porque ProtectedRoute se encarga de eso en App.js

  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    type: 'error',
    title: '',
    message: ''
  });

  useEffect(() => {
    const fetchShipments = async () => {
      try {
        const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';
        const response = await axios.get(`${API_URL}/shipments`);
        if (response.data.success) {
          // Tomar solo los 5 más recientes para el Dashboard
          setShipments(response.data.data.slice(0, 5));
        }
      } catch (error) {
        console.error('Error fetching dashboard shipments:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchShipments();
  }, []);

  // Colores Neón
  const neonColors = {
    cyan: '#00FFFF',
    magenta: '#FF00FF',
    yellow: '#FFFF00',
    green: '#00FF00',
    blue: '#0080FF',
    pink: '#FF10F0'
  };

  // Tema
  const theme = {
    bg: darkMode ? '#0A0E27' : '#F5F7FA',
    card: darkMode ? '#1a1f3a' : '#FFFFFF',
    text: darkMode ? '#E0E6F0' : '#0A2A43',
    textSecondary: darkMode ? '#A0A6B0' : '#666666',
    border: darkMode ? '#2a2f4a' : '#E0E0E0',
    gridBg: darkMode ? 'rgba(10, 42, 67, 0.3)' : 'rgba(10, 42, 67, 0.05)'
  };

  const chartDataLine = {
    labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sab', 'Dom'],
    datasets: [
      {
        label: 'Envíos Completados',
        data: [65, 78, 90, 88, 95, 110, 102],
        borderColor: neonColors.cyan,
        backgroundColor: `${neonColors.cyan}20`,
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: neonColors.cyan,
        pointBorderColor: neonColors.cyan,
        pointRadius: 6,
        pointHoverRadius: 8,
        shadowColor: neonColors.cyan,
      },
    ],
  };

  const chartDataBar = {
    labels: ['Local', 'Nacional', 'Internacional', 'B2B'],
    datasets: [
      {
        label: 'Envíos por Tipo',
        data: [120, 250, 80, 90],
        backgroundColor: [neonColors.cyan, neonColors.magenta, neonColors.yellow, neonColors.green],
        borderColor: [neonColors.cyan, neonColors.magenta, neonColors.yellow, neonColors.green],
        borderWidth: 2,
        borderRadius: 8,
        hoverBorderWidth: 3,
      },
    ],
  };

  const chartDataDoughnut = {
    labels: ['Completados', 'En Tránsito', 'Pendientes', 'Retrasados'],
    datasets: [
      {
        label: 'Estado de Envíos',
        data: [221, 156, 89, 34],
        backgroundColor: [neonColors.green, neonColors.blue, neonColors.yellow, neonColors.pink],
        borderColor: [neonColors.green, neonColors.blue, neonColors.yellow, neonColors.pink],
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: theme.text,
          font: { size: 12, weight: 'bold' },
          usePointStyle: true,
          padding: 15,
        },
      },
      tooltip: {
        backgroundColor: darkMode ? 'rgba(26, 31, 58, 0.9)' : 'rgba(255, 255, 255, 0.9)',
        titleColor: neonColors.cyan,
        bodyColor: theme.text,
        borderColor: neonColors.cyan,
        borderWidth: 2,
        padding: 12,
        displayColors: true,
      },
    },
    scales: {
      x: {
        grid: {
          color: darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
          drawBorder: false,
        },
        ticks: { color: theme.textSecondary, font: { weight: 'bold' } },
      },
      y: {
        grid: {
          color: darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
          drawBorder: false,
        },
        ticks: { color: theme.textSecondary, font: { weight: 'bold' } },
      },
    },
  };

  const getStatusBadgeClass = (status) => {
    const statusMap = {
      'EN_TRANSITO': 'status-in-transit',
      'ENTREGADO': 'status-delivered',
      'PENDIENTE': 'status-pending',
      'RECOGIDO': 'status-in-transit',
      'EN_REPARTO': 'status-in-transit',
      'CANCELADO': 'status-delayed',
      'EXCEPCION': 'status-delayed'
    };
    return statusMap[status] || 'status-pending';
  };

  return (
    <div
      style={{
        backgroundColor: darkMode
          ? '#050810'
          : '#ffffff',
        minHeight: '100vh',
        transition: 'background-color 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        backgroundAttachment: 'fixed',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Elementos decorativos animados en modo oscuro */}
      {darkMode && (
        <>
          <div style={{
            position: 'fixed',
            top: '10%',
            right: '5%',
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(0, 255, 255, 0.12) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none',
            filter: 'blur(60px)',
            zIndex: 0
          }}></div>
          <div style={{
            position: 'fixed',
            bottom: '10%',
            left: '8%',
            width: '350px',
            height: '350px',
            background: 'radial-gradient(circle, rgba(255, 16, 240, 0.1) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none',
            filter: 'blur(60px)',
            zIndex: 0
          }}></div>
          <div style={{
            position: 'fixed',
            top: '50%',
            right: '20%',
            width: '300px',
            height: '300px',
            background: 'radial-gradient(circle, rgba(0, 128, 255, 0.08) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none',
            filter: 'blur(50px)',
            zIndex: 0
          }}></div>
        </>
      )}
      <div className="dashboard-container" style={{ position: 'relative', zIndex: 10 }}>
        <Sidebar activeItem={activeItem} setActiveItem={setActiveItem} />

        {/* MAIN CONTENT */}
        <div className="main-content" style={{ backgroundColor: darkMode ? 'rgba(5, 8, 16, 0.95)' : '#f8f9fa', padding: '3rem', position: 'relative', zIndex: 2 }}>
          {/* HEADER CON TITLE Y THEME TOGGLE */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '3rem',
            paddingBottom: '2rem',
            borderBottom: darkMode ? '2px solid rgba(0, 255, 255, 0.15)' : '2px solid rgba(0, 123, 255, 0.15)'
          }}>
            <div>
              <h1 style={{
                color: darkMode ? '#b3eded' : '#2877cc',
                marginBottom: '0.5rem',
                fontSize: '4.5rem',
                fontWeight: '900',
                letterSpacing: '1px',
                textTransform: 'uppercase'
              }}>
                DASHBOARD
              </h1>
              <p style={{
                color: darkMode ? '#A0A6B0' : '#666666',
                fontSize: '1rem',
                fontWeight: '500',
                marginBottom: 0
              }}>
                Monitoreo en tiempo real de operaciones logísticas
              </p>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              style={{
                background: darkMode
                  ? 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)'
                  : 'linear-gradient(135deg, #007BFF 0%, #0056B3 100%)',
                border: 'none',
                borderRadius: '50px',
                padding: '1rem 1.8rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.7rem',
                fontWeight: '700',
                fontSize: '1rem',
                color: darkMode ? '#000' : '#fff',
                boxShadow: darkMode
                  ? '0 10px 30px rgba(255, 215, 0, 0.3), 0 0 20px rgba(255, 215, 0, 0.15)'
                  : '0 10px 30px rgba(0, 123, 255, 0.3), 0 0 20px rgba(0, 123, 255, 0.15)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                position: 'relative',
                zIndex: 10
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = darkMode
                  ? '0 15px 40px rgba(255, 215, 0, 0.5), 0 0 30px rgba(255, 215, 0, 0.25)'
                  : '0 15px 40px rgba(0, 123, 255, 0.5), 0 0 30px rgba(0, 123, 255, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = darkMode
                  ? '0 10px 30px rgba(255, 215, 0, 0.3), 0 0 20px rgba(255, 215, 0, 0.15)'
                  : '0 10px 30px rgba(0, 123, 255, 0.3), 0 0 20px rgba(0, 123, 255, 0.15)';
              }}
            >
              {darkMode ? <IoSunny size={22} /> : <IoMoon size={22} />}
              {darkMode ? 'Modo Claro' : 'Modo Oscuro'}
            </button>
          </div>

          {/* KPI CARDS - PRIMERA FILA */}
          <div className="row" style={{ marginBottom: '4rem', gap: '2rem', display: 'flex', justifyContent: 'space-between' }}>
            {[
              { title: 'Usuarios Activos', value: '1,368', icon: '👥', color: darkMode ? '#00FFFF' : '#007BFF', trend: '↑ 12% esta semana' },
              { title: 'Tiempo Promedio', value: '39 min', icon: '⏱️', color: darkMode ? '#FF10F0' : '#DC3545', trend: 'Entrega rápida' },
              { title: 'Proceso General', value: '56%', icon: '⚡', color: darkMode ? '#FFFF00' : '#FFC107', trend: 'En progreso' }
            ].map((card, idx) => (
              <div key={idx} style={{ flex: '1', minWidth: '0' }}>
                <div style={{
                  background: darkMode
                    ? `linear-gradient(135deg, rgba(26, 31, 58, 0.95), rgba(20, 45, 80, 0.85))`
                    : `linear-gradient(135deg, rgba(255, 255, 255, 1), rgba(245, 247, 250, 0.98))`,
                  padding: '2.5rem',
                  borderRadius: '18px',
                  border: `3px solid ${card.color}`,
                  boxShadow: darkMode
                    ? `0 15px 40px ${card.color}44, inset 0 0 20px ${card.color}15, 0 0 80px ${card.color}22`
                    : `0 12px 35px ${card.color}28, inset 0 0 15px ${card.color}18, 0 0 50px ${card.color}15`,
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer'
                }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-12px) scale(1.02)';
                    e.currentTarget.style.boxShadow = darkMode
                      ? `0 25px 60px ${card.color}66, inset 0 0 30px ${card.color}25, 0 0 100px ${card.color}33`
                      : `0 20px 50px ${card.color}40, inset 0 0 25px ${card.color}28, 0 0 70px ${card.color}25`;
                    e.currentTarget.querySelector('[data-title]').style.color = card.color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.boxShadow = darkMode
                      ? `0 15px 40px ${card.color}44, inset 0 0 20px ${card.color}15, 0 0 80px ${card.color}22`
                      : `0 12px 35px ${card.color}28, inset 0 0 15px ${card.color}18, 0 0 50px ${card.color}15`;
                    e.currentTarget.querySelector('[data-title]').style.color = darkMode ? '#A0A6B0' : '#666666';
                  }}
                >
                  {/* Fondo decorativo */}
                  <div style={{
                    position: 'absolute',
                    top: '-50%',
                    right: '-50%',
                    width: '250px',
                    height: '250px',
                    background: `radial-gradient(circle, ${card.color}20 0%, transparent 70%)`,
                    borderRadius: '50%',
                    pointerEvents: 'none'
                  }}></div>

                  <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                    <div style={{ fontSize: '2.8rem' }}>{card.icon}</div>
                    <span style={{ fontSize: '0.75rem', fontWeight: '900', color: card.color, textTransform: 'uppercase', letterSpacing: '1.5px', background: darkMode ? `${card.color}25` : `${card.color}20`, padding: '0.5rem 1rem', borderRadius: '10px', backdropFilter: 'blur(5px)' }}>
                      ⭐ Premium
                    </span>
                  </div>
                  <div data-title style={{
                    color: darkMode ? '#A0A6B0' : '#666666',
                    fontSize: '1rem',
                    fontWeight: '800',
                    marginBottom: '1rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.7px',
                    transition: 'color 0.3s ease'
                  }}>
                    {card.title}
                  </div>
                  <div style={{
                    color: card.color,
                    fontSize: '3.2rem',
                    fontWeight: '900',
                    textShadow: darkMode ? `0 0 25px ${card.color}50` : `0 0 15px ${card.color}30`,
                    marginBottom: '1rem',
                    letterSpacing: '-1px'
                  }}>
                    {card.value}
                  </div>
                  <div style={{ color: darkMode ? '#00FF00' : '#28A745', fontSize: '0.95rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {card.trend}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* METRICS CARDS - SEGUNDA FILA */}
          <div className="row" style={{ marginBottom: '4rem', gap: '2rem', display: 'flex', justifyContent: 'space-between' }}>
            {[
              { title: 'Total Envíos', value: '221', icon: '📦', color: darkMode ? '#00FF00' : '#28A745', unit: 'este mes' },
              { title: 'Carga Promedio', value: '322', icon: '⚖️', color: darkMode ? '#0080FF' : '#007BFF', unit: 'kg' },
              { title: 'Ingresos', value: '$9.2M', icon: '💰', color: darkMode ? '#FFFF00' : '#FFC107', unit: 'COP mensuales' },
              { title: 'Completados', value: '189', icon: '✓', color: darkMode ? '#FF10F0' : '#DC3545', unit: 'entregas' }
            ].map((card, idx) => (
              <div key={idx} style={{ flex: '1', minWidth: '0' }}>
                <div style={{
                  background: darkMode
                    ? `linear-gradient(135deg, rgba(26, 31, 58, 0.95), rgba(20, 45, 80, 0.85))`
                    : `linear-gradient(135deg, rgba(255, 255, 255, 1), rgba(245, 247, 250, 0.98))`,
                  padding: '2.2rem',
                  borderRadius: '16px',
                  border: `2px solid ${card.color}`,
                  boxShadow: darkMode
                    ? `0 10px 35px ${card.color}33, inset 0 0 15px ${card.color}12, 0 0 60px ${card.color}18`
                    : `0 8px 30px ${card.color}22, inset 0 0 12px ${card.color}15`,
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer'
                }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px) scale(1.015)';
                    e.currentTarget.style.boxShadow = darkMode
                      ? `0 18px 50px ${card.color}44, inset 0 0 25px ${card.color}20, 0 0 80px ${card.color}25`
                      : `0 15px 45px ${card.color}30, inset 0 0 20px ${card.color}20`;
                    e.currentTarget.querySelector('[data-mtitle]').style.color = card.color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.boxShadow = darkMode
                      ? `0 10px 35px ${card.color}33, inset 0 0 15px ${card.color}12, 0 0 60px ${card.color}18`
                      : `0 8px 30px ${card.color}22, inset 0 0 12px ${card.color}15`;
                    e.currentTarget.querySelector('[data-mtitle]').style.color = darkMode ? '#A0A6B0' : '#999999';
                  }}
                >
                  <div style={{ position: 'absolute', top: '-40%', right: '-40%', width: '180px', height: '180px', background: `radial-gradient(circle, ${card.color}18 0%, transparent 70%)`, borderRadius: '50%', pointerEvents: 'none' }}></div>
                  <div style={{ position: 'relative', zIndex: 2 }}>
                    <div style={{ fontSize: '2.4rem', marginBottom: '1.2rem' }}>{card.icon}</div>
                    <div data-mtitle style={{
                      color: darkMode ? '#A0A6B0' : '#999999',
                      fontSize: '0.9rem',
                      fontWeight: '800',
                      textTransform: 'uppercase',
                      marginBottom: '1rem',
                      transition: 'color 0.3s ease',
                      letterSpacing: '0.6px'
                    }}>
                      {card.title}
                    </div>
                    <div style={{
                      color: card.color,
                      fontSize: '2.6rem',
                      fontWeight: '900',
                      textShadow: darkMode ? `0 0 20px ${card.color}45` : `0 0 10px ${card.color}28`,
                      marginBottom: '0.8rem'
                    }}>
                      {card.value}
                    </div>
                    <div style={{ color: darkMode ? '#A0A6B0' : '#888888', fontSize: '0.85rem', fontWeight: '700' }}>
                      {card.unit}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CHARTS - FILA PRINCIPAL */}
          <div className="row" style={{ marginBottom: '4rem', gap: '2rem', display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ flex: '1', minWidth: '0' }}>
              <div style={{
                background: darkMode
                  ? `linear-gradient(135deg, rgba(26, 31, 58, 0.95), rgba(20, 45, 80, 0.85))`
                  : `linear-gradient(135deg, rgba(255, 255, 255, 1), rgba(245, 247, 250, 0.98))`,
                padding: '2.5rem',
                borderRadius: '18px',
                border: `2.5px solid ${darkMode ? '#00FFFF' : '#007BFF'}`,
                boxShadow: darkMode
                  ? '0 15px 45px rgba(0, 255, 255, 0.25), inset 0 0 20px rgba(0, 255, 255, 0.12), 0 0 80px rgba(0, 255, 255, 0.18)'
                  : '0 12px 40px rgba(0, 123, 255, 0.2), inset 0 0 15px rgba(0, 123, 255, 0.1)',
                height: '480px',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.4s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = darkMode
                    ? '0 25px 60px rgba(0, 255, 255, 0.40), inset 0 0 30px rgba(0, 255, 255, 0.18), 0 0 100px rgba(0, 255, 255, 0.25)'
                    : '0 20px 55px rgba(0, 123, 255, 0.35), inset 0 0 25px rgba(0, 123, 255, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = darkMode
                    ? '0 15px 45px rgba(0, 255, 255, 0.25), inset 0 0 20px rgba(0, 255, 255, 0.12), 0 0 80px rgba(0, 255, 255, 0.18)'
                    : '0 12px 40px rgba(0, 123, 255, 0.2), inset 0 0 15px rgba(0, 123, 255, 0.1)';
                }}
              >
                <div style={{ position: 'absolute', top: '-50%', right: '-50%', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(0, 255, 255, 0.12) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }}></div>
                <div style={{
                  color: darkMode ? '#00FFFF' : '#0A2A43',
                  fontSize: '1.4rem',
                  fontWeight: '900',
                  marginBottom: '1.8rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  textShadow: darkMode ? '0 0 20px rgba(0, 255, 255, 0.5)' : 'none',
                  position: 'relative',
                  zIndex: 2,
                  letterSpacing: '0.5px'
                }}>
                  📈 Desempeño Semanal
                </div>
                <Line data={chartDataLine} options={chartOptions} />
              </div>
            </div>
            <div style={{ flex: '1', minWidth: '0' }}>
              <div style={{
                background: darkMode
                  ? `linear-gradient(135deg, rgba(26, 31, 58, 0.95), rgba(20, 45, 80, 0.85))`
                  : `linear-gradient(135deg, rgba(255, 255, 255, 1), rgba(245, 247, 250, 0.98))`,
                padding: '2.5rem',
                borderRadius: '18px',
                border: `2.5px solid ${darkMode ? '#FF10F0' : '#DC3545'}`,
                boxShadow: darkMode
                  ? '0 15px 45px rgba(255, 16, 240, 0.25), inset 0 0 20px rgba(255, 16, 240, 0.12), 0 0 80px rgba(255, 16, 240, 0.18)'
                  : '0 12px 40px rgba(220, 53, 69, 0.2), inset 0 0 15px rgba(220, 53, 69, 0.1)',
                height: '480px',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.4s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = darkMode
                    ? '0 25px 60px rgba(255, 16, 240, 0.40), inset 0 0 30px rgba(255, 16, 240, 0.18), 0 0 100px rgba(255, 16, 240, 0.25)'
                    : '0 20px 55px rgba(220, 53, 69, 0.35), inset 0 0 25px rgba(220, 53, 69, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = darkMode
                    ? '0 15px 45px rgba(255, 16, 240, 0.25), inset 0 0 20px rgba(255, 16, 240, 0.12), 0 0 80px rgba(255, 16, 240, 0.18)'
                    : '0 12px 40px rgba(220, 53, 69, 0.2), inset 0 0 15px rgba(220, 53, 69, 0.1)';
                }}
              >
                <div style={{ position: 'absolute', top: '-50%', right: '-50%', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(255, 16, 240, 0.12) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }}></div>
                <div style={{
                  color: darkMode ? '#FF10F0' : '#DC3545',
                  fontSize: '1.4rem',
                  fontWeight: '900',
                  marginBottom: '1.8rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  textShadow: darkMode ? '0 0 20px rgba(255, 16, 240, 0.5)' : 'none',
                  position: 'relative',
                  zIndex: 2,
                  letterSpacing: '0.5px'
                }}>
                  📦 Envíos por Tipo
                </div>
                <Bar data={chartDataBar} options={chartOptions} />
              </div>
            </div>
          </div>

          {/* CHART DOUGHNUT */}
          <div style={{ marginBottom: '4rem' }}>
            <div style={{
              background: darkMode
                ? `linear-gradient(135deg, rgba(26, 31, 58, 0.95), rgba(20, 45, 80, 0.85))`
                : `linear-gradient(135deg, rgba(255, 255, 255, 1), rgba(245, 247, 250, 0.98))`,
              padding: '2.5rem',
              borderRadius: '18px',
              border: `2.5px solid ${darkMode ? '#00FF00' : '#28A745'}`,
              boxShadow: darkMode
                ? '0 15px 45px rgba(0, 255, 0, 0.25), inset 0 0 20px rgba(0, 255, 0, 0.12), 0 0 80px rgba(0, 255, 0, 0.18)'
                : '0 12px 40px rgba(40, 167, 69, 0.2), inset 0 0 15px rgba(40, 167, 69, 0.1)',
              width: '50%',
              height: '430px',
              backdropFilter: 'blur(10px)',
              transition: 'all 0.4s ease',
              position: 'relative',
              overflow: 'hidden',
              cursor: 'pointer',
              margin: '0 auto'
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = darkMode
                  ? '0 25px 60px rgba(0, 255, 0, 0.40), inset 0 0 30px rgba(0, 255, 0, 0.18), 0 0 100px rgba(0, 255, 0, 0.25)'
                  : '0 20px 55px rgba(40, 167, 69, 0.35), inset 0 0 25px rgba(40, 167, 69, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = darkMode
                  ? '0 15px 45px rgba(0, 255, 0, 0.25), inset 0 0 20px rgba(0, 255, 0, 0.12), 0 0 80px rgba(0, 255, 0, 0.18)'
                  : '0 12px 40px rgba(40, 167, 69, 0.2), inset 0 0 15px rgba(40, 167, 69, 0.1)';
              }}
            >
              <div style={{ position: 'absolute', top: '-50%', right: '-50%', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(0, 255, 0, 0.12) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }}></div>
              <div style={{
                color: darkMode ? '#00FF00' : '#28A745',
                fontSize: '1.4rem',
                fontWeight: '900',
                marginBottom: '1.8rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.8rem',
                textShadow: darkMode ? '0 0 20px rgba(0, 255, 0, 0.5)' : 'none',
                position: 'relative',
                zIndex: 2,
                letterSpacing: '0.5px'
              }}>
                ✓ Estado de Envíos
              </div>
              <Doughnut data={chartDataDoughnut} options={chartOptions} />
            </div>
          </div>

          {/* SHIPMENTS TABLE */}
          <div style={{
            background: darkMode
              ? `linear-gradient(135deg, rgba(26, 31, 58, 0.95), rgba(20, 45, 80, 0.85))`
              : `linear-gradient(135deg, rgba(255, 255, 255, 1), rgba(245, 247, 250, 0.98))`,
            padding: '2.5rem',
            borderRadius: '18px',
            border: `2.5px solid ${darkMode ? '#0080FF' : '#007BFF'}`,
            boxShadow: darkMode
              ? '0 15px 45px rgba(0, 128, 255, 0.25), inset 0 0 20px rgba(0, 128, 255, 0.12), 0 0 80px rgba(0, 128, 255, 0.18)'
              : '0 12px 40px rgba(0, 123, 255, 0.2), inset 0 0 15px rgba(0, 123, 255, 0.1)',
            overflowX: 'auto',
            backdropFilter: 'blur(10px)',
            transition: 'all 0.4s ease',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{ position: 'absolute', top: '-50%', left: '-50%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(0, 128, 255, 0.1) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }}></div>
            <h3 style={{
              color: darkMode ? '#0080FF' : '#0A2A43',
              marginBottom: '2rem',
              fontSize: '1.4rem',
              fontWeight: '900',
              display: 'flex',
              alignItems: 'center',
              gap: '0.8rem',
              textShadow: darkMode ? '0 0 20px rgba(0, 128, 255, 0.5)' : 'none',
              position: 'relative',
              zIndex: 2,
              letterSpacing: '0.5px'
            }}>
              🚚 Envíos Recientes
            </h3>
            <div style={{ position: 'relative', zIndex: 2 }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '0.95rem'
              }}>
                <thead>
                  <tr style={{
                    borderBottom: `2.5px solid ${darkMode ? 'rgba(0, 128, 255, 0.5)' : 'rgba(0, 123, 255, 0.4)'}`,
                    background: darkMode ? 'rgba(0, 128, 255, 0.12)' : 'rgba(0, 123, 255, 0.08)'
                  }}>
                    <th style={{
                      padding: '1.3rem',
                      color: darkMode ? '#0080FF' : '#0A2A43',
                      fontWeight: '900',
                      textAlign: 'left',
                      textTransform: 'uppercase',
                      fontSize: '0.9rem',
                      letterSpacing: '1px'
                    }}>Guía</th>
                    <th style={{
                      padding: '1.3rem',
                      color: darkMode ? '#0080FF' : '#0A2A43',
                      fontWeight: '900',
                      textAlign: 'left',
                      textTransform: 'uppercase',
                      fontSize: '0.9rem',
                      letterSpacing: '1px'
                    }}>Estado</th>
                    <th style={{
                      padding: '1.3rem',
                      color: darkMode ? '#0080FF' : '#0A2A43',
                      fontWeight: '900',
                      textAlign: 'left',
                      textTransform: 'uppercase',
                      fontSize: '0.9rem',
                      letterSpacing: '1px'
                    }}>Origen</th>
                    <th style={{
                      padding: '1.3rem',
                      color: darkMode ? '#0080FF' : '#0A2A43',
                      fontWeight: '900',
                      textAlign: 'left',
                      textTransform: 'uppercase',
                      fontSize: '0.9rem',
                      letterSpacing: '1px'
                    }}>Destino</th>
                    <th style={{
                      padding: '1.3rem',
                      color: darkMode ? '#0080FF' : '#0A2A43',
                      fontWeight: '900',
                      textAlign: 'left',
                      textTransform: 'uppercase',
                      fontSize: '0.9rem',
                      letterSpacing: '1px'
                    }}>Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  {shipments.map((shipment, idx) => (
                    <tr
                      key={shipment.id}
                      style={{
                        borderBottom: `1px solid ${darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'}`,
                        background: idx % 2 === 0
                          ? darkMode ? 'rgba(0, 128, 255, 0.06)' : 'rgba(0, 123, 255, 0.05)'
                          : 'transparent',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = darkMode ? 'rgba(0, 128, 255, 0.15)' : 'rgba(0, 123, 255, 0.12)';
                        e.currentTarget.style.borderLeft = `4px solid ${darkMode ? '#0080FF' : '#007BFF'}`;
                        e.currentTarget.style.paddingLeft = '1rem';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = idx % 2 === 0
                          ? darkMode ? 'rgba(0, 128, 255, 0.06)' : 'rgba(0, 123, 255, 0.05)'
                          : 'transparent';
                        e.currentTarget.style.borderLeft = 'none';
                        e.currentTarget.style.paddingLeft = '0';
                      }}
                    >
                      <td style={{
                        padding: '1.2rem',
                        color: darkMode ? '#E0E6F0' : '#0A2A43',
                        fontWeight: '700',
                        fontFamily: 'monospace'
                      }}>{shipment.trackingNumber}</td>
                      <td style={{ padding: '1.2rem' }}>
                        <span style={{
                          padding: '0.6rem 1.2rem',
                          borderRadius: '25px',
                          fontSize: '0.85rem',
                          fontWeight: '700',
                          background: shipment.status === 'ENTREGADO'
                            ? (darkMode ? 'rgba(0, 255, 0, 0.2)' : 'rgba(40, 167, 69, 0.15)')
                            : shipment.status === 'PENDIENTE'
                              ? (darkMode ? 'rgba(255, 255, 0, 0.2)' : 'rgba(255, 193, 7, 0.15)')
                              : (darkMode ? 'rgba(0, 128, 255, 0.2)' : 'rgba(0, 123, 255, 0.15)'),
                          color: shipment.status === 'ENTREGADO'
                            ? (darkMode ? '#00FF00' : '#28A745')
                            : shipment.status === 'PENDIENTE'
                              ? (darkMode ? '#FFFF00' : '#FFC107')
                              : (darkMode ? '#0080FF' : '#007BFF'),
                          border: `2px solid ${shipment.status === 'ENTREGADO'
                            ? (darkMode ? '#00FF00' : '#28A745')
                            : shipment.status === 'PENDIENTE'
                              ? (darkMode ? '#FFFF00' : '#FFC107')
                              : (darkMode ? '#0080FF' : '#007BFF')}`
                        }}>
                          {shipment.status}
                        </span>
                      </td>
                      <td style={{ padding: '1.2rem', color: darkMode ? '#E0E6F0' : '#333333', fontWeight: '600' }}>
                        {shipment.origin}
                      </td>
                      <td style={{ padding: '1.2rem', color: darkMode ? '#E0E6F0' : '#333333', fontWeight: '600' }}>
                        {shipment.destination}
                      </td>
                      <td style={{ padding: '1.2rem', color: darkMode ? '#A0A6B0' : '#666666', fontWeight: '500' }}>
                      </td>
                      <td style={{ padding: '1.2rem', color: darkMode ? '#A0A6B0' : '#666666', fontWeight: '500' }}>
                        {new Date(shipment.createdAt).toLocaleDateString('es-CO')}
                      </td>
                    </tr>
                  ))}
                  {shipments.length === 0 && !loading && (
                    <tr>
                      <td colSpan="5" style={{ textAlign: 'center', padding: '3rem', color: theme.textSecondary }}>
                        No hay envíos registrados recientemente.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <NotificationModal
        isOpen={modalConfig.isOpen}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
        onClose={() => setModalConfig({ ...modalConfig, isOpen: false })}
      />
    </div>
  );
};

export default Dashboard;
