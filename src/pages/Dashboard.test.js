import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import axios from 'axios';
import Dashboard from './Dashboard';

jest.mock('../components/Sidebar', () => ({
  __esModule: true,
  default: () => <div>Sidebar</div>
}));

jest.mock('../components/KPICard', () => ({
  __esModule: true,
  default: () => <div>KPICard</div>
}));

jest.mock('../components/NotificationModal', () => ({
  __esModule: true,
  default: () => <div>NotificationModal</div>
}));

jest.mock('react-chartjs-2', () => ({
  __esModule: true,
  Line: () => <div>LineChart</div>,
  Bar: () => <div>BarChart</div>,
  Doughnut: () => <div>DoughnutChart</div>
}));

jest.mock('react-icons/io5', () => ({
  __esModule: true,
  IoSunny: () => <span>Sunny</span>,
  IoMoon: () => <span>Moon</span>
}));

jest.mock('react-router-dom', () => ({
  __esModule: true,
  useNavigate: () => jest.fn()
}));

jest.mock('../context/AuthContext', () => ({
  __esModule: true,
  useAuth: () => ({
    user: { id: '123', name: 'Test User' },
    logout: jest.fn()
  })
}));

jest.mock('axios', () => ({
  get: jest.fn()
}));

const mockedAxios = axios;

const shipmentsMock = [
  {
    id: '1',
    trackingNumber: 'ABC123',
    status: 'ENTREGADO',
    origin: 'Bogotá',
    destination: 'Medellín',
    createdAt: '2026-05-10T12:00:00Z'
  },
  {
    id: '2',
    trackingNumber: 'XYZ789',
    status: 'PENDIENTE',
    origin: 'Cali',
    destination: 'Cartagena',
    createdAt: '2026-05-11T12:00:00Z'
  }
];

describe('Dashboard', () => {
  beforeEach(() => {
    mockedAxios.get.mockResolvedValue({
      data: {
        success: true,
        data: shipmentsMock
      }
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders dashboard header, charts, recent shipments and toggles theme', async () => {
    render(<Dashboard />);

    expect(screen.getByText(/DASHBOARD/i)).toBeInTheDocument();
    expect(screen.getByText(/Monitoreo en tiempo real de operaciones logísticas/i)).toBeInTheDocument();
    expect(screen.getByText(/Sidebar/i)).toBeInTheDocument();
    expect(screen.getByText(/LineChart/i)).toBeInTheDocument();
    expect(screen.getByText(/BarChart/i)).toBeInTheDocument();
    expect(screen.getByText(/DoughnutChart/i)).toBeInTheDocument();

    expect(mockedAxios.get).toHaveBeenCalledTimes(1);
    expect(mockedAxios.get).toHaveBeenCalledWith(expect.stringContaining('/shipments'));

    expect(await screen.findByText(/ABC123/i)).toBeInTheDocument();
    expect(screen.getByText(/ENTREGADO/i)).toBeInTheDocument();
    expect(screen.getByText(/Bogotá/i)).toBeInTheDocument();
    expect(screen.getByText(/Medellín/i)).toBeInTheDocument();

    const themeButton = screen.getByRole('button', { name: /Modo Claro/i });
    fireEvent.click(themeButton);
    expect(screen.getByRole('button', { name: /Modo Oscuro/i })).toBeInTheDocument();
  });

  it('shows empty shipments state if the dashboard request fails', async () => {
    mockedAxios.get.mockRejectedValueOnce(new Error('Server error'));

    render(<Dashboard />);

    expect(screen.getByText(/DASHBOARD/i)).toBeInTheDocument();
    expect(await screen.findByText(/No hay envíos registrados recientemente/i)).toBeInTheDocument();
  });

  it('renders dark mode decorations and handles hover on metric cards', async () => {
    mockedAxios.get.mockResolvedValueOnce({
      data: {
        success: true,
        data: [
          {
            id: '1',
            trackingNumber: 'TEST123',
            status: 'ENTREGADO',
            origin: 'Bogotá',
            destination: 'Medellín',
            createdAt: '2026-05-10T12:00:00Z'
          }
        ]
      }
    });

    const { container } = render(<Dashboard />);

    expect(await screen.findByText(/TEST123/i)).toBeInTheDocument();
    const decorDivs = Array.from(container.querySelectorAll('div')).filter(
      (div) => div.style.position === 'fixed' && div.style.filter === 'blur(60px)'
    );
    expect(decorDivs.length).toBeGreaterThan(0);

    const themeButton = screen.getByRole('button', { name: /Modo Claro/i });
    fireEvent.mouseEnter(themeButton);
    expect(themeButton).toHaveStyle('transform: translateY(-3px)');
    fireEvent.mouseLeave(themeButton);
    expect(themeButton).toHaveStyle('transform: translateY(0)');

    fireEvent.click(themeButton);
    expect(screen.getByRole('button', { name: /Modo Oscuro/i })).toBeInTheDocument();

    const kpiTitle = screen.getByText(/Usuarios Activos/i);
    const kpiCard = Array.from(container.querySelectorAll('div')).find(
      (div) => div.style.cursor === 'pointer' && div.contains(kpiTitle)
    );
    expect(kpiCard).toBeInTheDocument();
    fireEvent.mouseEnter(kpiCard);
    fireEvent.mouseLeave(kpiCard);

    const findAncestorWithCursor = (element) => {
      let node = element;
      while (node && node !== document.body) {
        if (node.style?.cursor === 'pointer') return node;
        node = node.parentElement;
      }
      return null;
    };

    const pointerDivs = Array.from(container.querySelectorAll('div')).filter(
      (div) => div.style.cursor === 'pointer'
    );
    expect(pointerDivs.length).toBeGreaterThan(3);
    pointerDivs.slice(1, 6).forEach((div) => {
      fireEvent.mouseEnter(div);
      fireEvent.mouseLeave(div);
    });
  });
});
