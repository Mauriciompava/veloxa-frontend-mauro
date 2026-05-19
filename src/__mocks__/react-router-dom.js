const React = require('react');

const mockNavigate = jest.fn();

const MemoryRouter = ({ children }) => <>{children}</>;
const Link = ({ to, children, ...props }) => <a href={to} {...props}>{children}</a>;
const Navigate = ({ to }) => <div>Redirected to {to}</div>;
const useNavigate = () => mockNavigate;

module.exports = {
  __esModule: true,
  MemoryRouter,
  Link,
  Navigate,
  useNavigate,
  __mockNavigate: mockNavigate,
};
