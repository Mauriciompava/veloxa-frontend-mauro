import React from 'react';

jest.mock('react-dom/client', () => ({
  __esModule: true,
  default: {
    createRoot: jest.fn()
  }
}));

import { default as ReactDOM } from 'react-dom/client';
const createRoot = ReactDOM.createRoot;

jest.mock('./App', () => () => <div>App</div>);
jest.mock('./index.css', () => ({}));

describe('index', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="root"></div>';
    createRoot.mockReturnValue({ render: jest.fn() });
  });

  afterEach(() => {
    jest.resetModules();
    jest.clearAllMocks();
  });

  it('creates a React root and renders the App', () => {
    require('./index');

    expect(createRoot).toHaveBeenCalledWith(document.getElementById('root'));
    expect(createRoot().render).toHaveBeenCalled();
  });
});
