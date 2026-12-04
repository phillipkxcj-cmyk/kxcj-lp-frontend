import "../styles/buttons.css";
import { useNavigate } from "react-router-dom";
import SurveyButton from "../assets/Survey_Button.png";

export const SURVEY_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSd-bLZXfco_61cxmhEnO8AUcyp1VSD1l5DK36GRlLy-u6hs0Q/viewform";

type props = {
  back?: boolean;
  currentPage: string;
  listenNow?: boolean;
  cal?: boolean;
  about?: boolean;
  survey?: boolean;
};

function SideButtons(props: props) {
  const buttonArr = [
    "Listen Now",
    "Donate",
    "Get Involved",
    "Shop",
    "Become a DJ",
  ];
  const linkArr = [
    "/listenNow",
    "/donate",
    "/getInvolved",
    "https://kxcj-lp-merch.printify.me",
    "/becomeadj",
  ];
  const navigate = useNavigate();
  const { back = false, listenNow = false, currentPage } = props;

  return (
      <div className="side_buttons">
        {props.survey && (
          <a
            href={SURVEY_URL}
            className="survey-side"
            target="_blank"
            rel="noreferrer"
          >
            <img src={SurveyButton} alt="Take the KXCJ 2026 Survey" />
          </a>
        )}
        {back && (
          <button
            className="button-wood-plank back"
            onClick={() => navigate(-1)}
            id="back"
          ></button>
        )}
        {listenNow && (
          <button
            className="button-wood-plank back"
            onClick={() => navigate("/about")}
            id="about"
          ></button>
          
        )}
        {buttonArr.map((button: string, i: any) => {
          if (linkArr[i] === currentPage) {
            return null;
          } else {
            const isExternal = linkArr[i].startsWith("http");
            return (
              <div key={i}>
                <a
                  href={linkArr[i]}
                  target={isExternal ? "_blank" : undefined}
                  rel="noopener noreferrer"
                >
                  <button id={`id-${i}`} className="button-wood-plank"></button>
                </a>
              </div>
            );
          }
        })}
        {props.cal && (
          <button
          id="id-5"
          className="button-wood-plank"
          onClick={() =>
            window.open('https://www.theivnews.com/events/', '_blank')
          }
        ></button>
        )}
      </div>
  );
}

export default SideButtons;
