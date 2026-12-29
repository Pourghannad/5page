import React, { useEffect, useState } from "react";
import classNames from "classnames";
import style from "./style.module.scss";
import { withRouter } from "react-router-dom";
import { LSG, LSS } from "../../utils/store";
import { merge } from "../../utils/lodash";
import { ReactComponent as StartSvg } from "../../assets/star.svg";
import { SECTIONS, getSection } from "src/utils/sections";
import useQueryParams from "src/utils/useQueryParams";

const Level = (props) => {
  const { queryParams } = useQueryParams();
  const sectionKey = getSection(queryParams.section).key;
  const section = SECTIONS[sectionKey];

  const [active, setActive] = useState(false);
  const [level, setLevel] = useState(section.levels);

  useEffect(() => {
    LSS("section", sectionKey);
    setLevel(section.levels);
    let levelObject = [];
    try {
      levelObject = JSON.parse(LSG(section.storageKey)) || [];
    } catch (error) {
      levelObject = [];
    }
    if (Object.keys(levelObject).length > 0) {
      const validNumbers = section.levels.map((item) => item.number);
      const savedLevels = levelObject.filter((item) =>
        validNumbers.includes(item.number)
      );
      const sortedLevels =
        merge(section.levels, savedLevels, "number").sort((a, b) => {
          if (a.number < b.number) return -1;
          return 1;
        }) || section.levels;
      setLevel(sortedLevels);
    }
  }, [sectionKey, section.levels, section.storageKey]);

  useEffect(() => {
    setTimeout(() => {
      setActive(true);
    }, 100);
  }, []);

  const switchSection = (key) => {
    if (key === sectionKey) return;
    props.history.push(`/level?section=${key}`);
  };

  return (
    <div
      className={classNames(style["level-modal"], { [style["active"]]: active })}
    >
      <header>
        <h6>LEVEL SELECT</h6>
        <button
            className={style["back"]}
            onClick={() => {
              props.history.push("/", { from: "level" });
            }}
          ></button>
      </header>
      <div className={style["section-tabs"]}>
        {Object.values(SECTIONS).map((item) => (
          <button
            key={item.key}
            className={classNames(style["section-tab"], {
              [style["active-tab"]]: item.key === sectionKey,
            })}
            onClick={() => switchSection(item.key)}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div>
        {level.map((item) => (
          <span
            key={`level-${item.number}`}
            onClick={() => item?.soon ? null : props.history.push(`/play?level=${item.number}&section=${sectionKey}`)}
            className={classNames({[style["soon"]]: item?.soon})}
          >
            {(item.count.wrong || item.count.correct) ?
              <div className={classNames(style["star-wrapper"], {
                [style["three-star"]]: !item.count?.wrong && item.count.correct,
                [style["two-star"]]: item.count?.wrong && item.count?.wrong < 2  && item.count.correct,
                [style["one-star"]]: item.count?.wrong && item.count?.wrong >= 2  && item.count.correct
              })}>
                <StartSvg /><StartSvg /><StartSvg />
              </div>
            : <></>}
            {item.number}
          </span>
        ))}
      </div>
    </div>
  );
};

export default withRouter(Level);
