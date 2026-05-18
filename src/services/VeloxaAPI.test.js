import VeloxaAPI from './VeloxaAPI';

describe('VeloxaAPI service', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.resetAllMocks();
  });

  it('returns success from createShipment', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: jest.fn().mockResolvedValue({ trackingNumber: 'T123', estimatedCost: 'COP 10.000', estimatedDays: 2 })
    });

    const result = await VeloxaAPI.createShipment({});

    expect(result).toMatchObject({
      success: true,
      trackingNumber: 'T123',
      estimatedCost: 'COP 10.000',
      estimatedDays: 2
    });
  });

  it('returns failure when createShipment is not ok', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false, statusText: 'Bad Request' });

    const result = await VeloxaAPI.createShipment({});

    expect(result.success).toBe(false);
    expect(result.error).toMatch(/Error al crear envío/i);
  });

  it('stores token after successful login', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: jest.fn().mockResolvedValue({ token: 'abc123' })
    });

    jest.spyOn(Storage.prototype, 'setItem');
    const result = await VeloxaAPI.login('user@example.com', 'password');

    expect(result.success).toBe(true);
    expect(localStorage.setItem).toHaveBeenCalledWith('token', 'abc123');
  });

  it('returns failure when login is not ok', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false, statusText: 'Unauthorized' });

    const result = await VeloxaAPI.login('user@example.com', 'password');

    expect(result.success).toBe(false);
    expect(result.error).toMatch(/Credenciales inválidas/i);
  });

  it('removes token on logout and returns success', () => {
    localStorage.setItem('token', 'abc123');
    const result = VeloxaAPI.logout();

    expect(result.success).toBe(true);
    expect(localStorage.getItem('token')).toBe(null);
  });

  it('returns the token from getToken', () => {
    localStorage.setItem('token', 'xyz');
    expect(VeloxaAPI.getToken()).toBe('xyz');
  });

  it('returns shipment status when response is ok', async () => {
    global.fetch.mockResolvedValueOnce({ ok: true, json: jest.fn().mockResolvedValue({ id: '1', status: 'ENTREGADO' }) });
    const result = await VeloxaAPI.getShipmentStatus('ABC');

    expect(result.success).toBe(true);
    expect(result.data.status).toBe('ENTREGADO');
  });

  it('returns failure when getShipmentStatus is not ok', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false, statusText: 'Not Found' });
    const result = await VeloxaAPI.getShipmentStatus('ABC');

    expect(result.success).toBe(false);
    expect(result.error).toMatch(/Envío no encontrado/i);
  });

  it('returns my shipments data successfully', async () => {
    global.fetch.mockResolvedValueOnce({ ok: true, json: jest.fn().mockResolvedValue([{ id: '1' }]) });
    const result = await VeloxaAPI.getMyShipments('user123');

    expect(result.success).toBe(true);
    expect(result.data).toEqual([{ id: '1' }]);
  });

  it('returns failure when getMyShipments fails', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false, statusText: 'Bad Request' });
    const result = await VeloxaAPI.getMyShipments('user123');

    expect(result.success).toBe(false);
    expect(result.error).toMatch(/Error al obtener envíos/i);
  });

  it('calculates a quote successfully', async () => {
    global.fetch.mockResolvedValueOnce({ ok: true, json: jest.fn().mockResolvedValue({ cost: 'COP 10000' }) });
    const result = await VeloxaAPI.calculateQuote('Bogotá', 'Medellín', 5);

    expect(result.success).toBe(true);
    expect(result.data.cost).toBe('COP 10000');
  });

  it('returns failure when calculateQuote is not ok', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false, statusText: 'Bad Request' });
    const result = await VeloxaAPI.calculateQuote('Bogotá', 'Medellín', 5);

    expect(result.success).toBe(false);
    expect(result.error).toMatch(/Error al calcular cotización/i);
  });

  it('submits contact data successfully', async () => {
    global.fetch.mockResolvedValueOnce({ ok: true, json: jest.fn().mockResolvedValue({ received: true }) });
    const result = await VeloxaAPI.submitContact({ name: 'Test' });

    expect(result.success).toBe(true);
    expect(result.data.received).toBe(true);
  });

  it('returns failure when submitContact is not ok', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false, statusText: 'Bad Request' });
    const result = await VeloxaAPI.submitContact({ name: 'Test' });

    expect(result.success).toBe(false);
    expect(result.error).toMatch(/Error al enviar contacto/i);
  });

  it('registers a user successfully', async () => {
    global.fetch.mockResolvedValueOnce({ ok: true, json: jest.fn().mockResolvedValue({ id: 'user123' }) });
    const result = await VeloxaAPI.register({ email: 'test@example.com' });

    expect(result.success).toBe(true);
    expect(result.data.id).toBe('user123');
  });

  it('returns failure when register is not ok', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false, statusText: 'Bad Request' });
    const result = await VeloxaAPI.register({ email: 'test@example.com' });

    expect(result.success).toBe(false);
    expect(result.error).toMatch(/Error al registrarse/i);
  });

  it('gets platform info successfully', async () => {
    global.fetch.mockResolvedValueOnce({ ok: true, json: jest.fn().mockResolvedValue({ info: 'Platform' }) });
    const result = await VeloxaAPI.getPlatformInfo();

    expect(result.success).toBe(true);
    expect(result.data.info).toBe('Platform');
  });

  it('returns failure when getPlatformInfo is not ok', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false, statusText: 'Error' });
    const result = await VeloxaAPI.getPlatformInfo();

    expect(result.success).toBe(false);
    expect(result.error).toMatch(/Error al obtener información de plataforma/i);
  });

  it('tracks a shipment successfully', async () => {
    global.fetch.mockResolvedValueOnce({ ok: true, json: jest.fn().mockResolvedValue({ status: 'EN_TRANSITO' }) });
    const result = await VeloxaAPI.trackShipment('TRK123');

    expect(result.success).toBe(true);
    expect(result.data.status).toBe('EN_TRANSITO');
  });

  it('returns failure when trackShipment is not ok', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false, statusText: 'Not Found' });
    const result = await VeloxaAPI.trackShipment('TRK123');

    expect(result.success).toBe(false);
    expect(result.error).toMatch(/Envío no encontrado/i);
  });
});
