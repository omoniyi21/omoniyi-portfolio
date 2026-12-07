import { useNavigate } from "react-router-dom";
import Button from "./button/Button";

export default function BackToPreviousPage() {
  const navigate = useNavigate();

  const returnToPreviousPage = (event) => {
    event.preventDefault();

    if (window.history.state?.idx > 0) {
      navigate(-1);
      return;
    }

    navigate("/work");
  };

  return <Button appearance="portfolio" variant="secondary" back className="study-back" href="/work" onClick={returnToPreviousPage}>Back to previous page</Button>;
}
