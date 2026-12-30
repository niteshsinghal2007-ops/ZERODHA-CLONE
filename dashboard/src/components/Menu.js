import { useState } from "react";
import { Link } from "react-router-dom";

const Menu = () => {
  const [selectedMenu, setselectedMenu] = useState(0);
  const [isProfileDropdownOpen, setisProfileDropdownOpen] = useState(false);
  const handleMenuCLick = (index) => {
    setselectedMenu(index);
  };
  const handleProfileClick = () => {
    setisProfileDropdownOpen(!isProfileDropdownOpen);
  };
  return (
    <div className="menu-container">
      <img src="logo.png" style={{ width: "50px" }} />
      <div className="menus">
        <ul>
          <Link to="/" onClick={() => handleMenuCLick(0)}>
            <li>
              <p className={selectedMenu === 0 ? "menu selected " : "menu"}>
                Dashboard
              </p>
            </li>
          </Link>
          <Link to="/" onClick={() => handleMenuCLick(1)}>
            <li>
              <p className={selectedMenu === 1 ? "menu selected " : "menu"}>
                Orders
              </p>
            </li>
          </Link>
          <Link to="/holdings" onClick={() => handleMenuCLick(2)}>
            <li>
              <p className={selectedMenu === 2 ? "menu selected" : "menu"}>
                Holdings
              </p>
            </li>
          </Link>

          <Link to="/positions" onClick={() => handleMenuCLick(3)}>
            <li>
              <p className={selectedMenu === 3 ? "menu selected" : "menu"}>
                Positions
              </p>
            </li>
          </Link>

          <Link to="/funds" onClick={() => handleMenuCLick(4)}>
            <li>
              <p className={selectedMenu === 4 ? "menu selected" : "menu"}>
                Funds
              </p>
            </li>
          </Link>

          <Link to="/apps" onClick={() => handleMenuCLick(5)}>
            <li>
              <p className={selectedMenu === 5 ? "menu selected" : "menu"}>
                Apps
              </p>
            </li>
          </Link>
        </ul>
        <hr />
        <div className="profile" onClick={handleProfileClick}>
          <div className="avatar">ZU</div>
          <p className="username">USERID</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;
