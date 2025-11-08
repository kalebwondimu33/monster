import React from "react";
import "./cardlist.css";
import Card from "../card/Card";

const CardList = (props) => {
  return (
    <div className="card-list">
      {props.monster.map((monst, key) => (
        <Card monster={monst} key={monst.id} />
      ))}
    </div>
  );
};

export default CardList;
