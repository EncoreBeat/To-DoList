import { NavLink } from "react-router-dom";

const ClientPage = () => {
  return (
    <div>
      Client strona <NavLink to="/invoice">idź do Invoice</NavLink>
    </div>
  );
};

export default ClientPage;
