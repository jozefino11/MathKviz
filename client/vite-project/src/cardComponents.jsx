const CardComponent = ({ card, handleClickOnCard }) => {
  const clickOnCard = () => {
    handleClickOnCard(card.id);
  };

  return (
    <span>
      {card.showCard ? (
        <img
          src="crocodile2.jpg"
          style={{ width: "120px", height: "120px" }}
          onClick={clickOnCard}
        />
      ) : (
        <img
          src="blank.jpg"
          style={{ width: "120px", height: "120px" }}
          onClick={clickOnCard}
        />
      )}
    </span>
  );
};

export default CardComponent;
