import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Search = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // redirect search → map with same query
    navigate(`/map${location.search}`);
  }, [location, navigate]);

  return null;
};

export default Search;
