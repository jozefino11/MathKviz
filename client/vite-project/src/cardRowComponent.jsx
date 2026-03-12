import { useState } from "react";
import CardComponent from "./cardComponents";

const CardRowComponent = ({ numberOfColumns, cardRow, handleClickOnCard }) => {
  return (
    <div>
      {cardRow.map((card) => {
        return (
          <CardComponent card={card} handleClickOnCard={handleClickOnCard} />
        );
      })}
    </div>
  );
};

export default CardRowComponent;
