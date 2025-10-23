import {useNavigate} from "react-router-dom";

const Button = ({ buttonText, setString, string, ariaLabel, navigateTo }) => {

  const navigate = useNavigate();
  return (
  <button 
  style={{
    backgroundColor: "blue",
    color: "white",
    fontSize: "20px",
    margin: "5px",
  }}
  onClick={() => {
    setString(string)
    navigate(navigateTo)
    }}
  ariaLabel={ariaLabel}
  >{buttonText}</button>)
  
};

export default Button;
