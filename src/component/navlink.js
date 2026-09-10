import { Link } from "react-router-dom";

const LogNavLink = ({ to, children }) => {
  const logNavigation = () => {
    // Log details of the navigation
    console.log(`Navigating to: ${to}`);
  };

  return (
    <div onClick={logNavigation}>
      {/* Use the 'to' prop to create the link */}
      <Link to={to}>{children}</Link>
    </div>
  );
};

export default LogNavLink;
