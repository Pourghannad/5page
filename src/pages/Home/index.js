import React, { useEffect, useState } from "react";
import classNames from "classnames";
import style from "./style.module.scss";
import Intro from "./component/intro";
import packageJson from '../../../package.json';
import { ReactComponent as Play } from "../../assets/play.svg";
import { ReactComponent as About } from "../../assets/about.svg";
import { LSG } from "../../utils/store";
import { withRouter } from "react-router-dom";
const Home = (props) => {
  const [intro, setIntro] = useState(!LSG("intro"));
  const section = LSG("section") || (LSG("level") ? "classic" : "");
  useEffect(() => {
    setTimeout(() => {
      setIntro(false);
    }, 1200);
  }, []);
  return (
    <div className={style["home-page-container"]}>
      <div
        className={classNames(style["intro-wrapper"], {
          [style["deactive-intro"]]: !intro,
        })}
      >
        <Intro />
      </div>
      <React.Fragment>
        <span className={style["fivepage-logo-type"]}>5Page</span>
        <div className={style["action-button-container"]}>
          <button
            style={{ display: "none" }}
            aria-label="About"
            onClick={() => props.history.push("/about")}
          >
            <About />
          </button>
          <button
            aria-label="Play"
            onClick={() =>
              section
                ? props.history.push(`/level?section=${section}`)
                : props.history.push("/select")
            }
          >
            <Play />
          </button>
        </div>
        <span className={style["version-number"]}>V {packageJson.version}</span>
      </React.Fragment>
    </div>
  );
};

export default withRouter(Home);
