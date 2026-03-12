import { useState, useMemo } from "react";
import "./App.css";
import CardRowComponent from "./cardRowComponent";
import { useEffect } from "react";
import GameEndComponent from "./gameEndComponent";

function App() {
  const [roundIndex, setRoundIndex] = useState(0);
  const [numberOfRows, setNumberOfRows] = useState(0);
  const [numberOfColumns, setNumberOfColumns] = useState(0);
  const [question, setQuestion] = useState("");
  const [numberOfTask, setNumberOfTask] = useState(11110);
  const [gameEnd, setGameEnd] = useState(false);
  const [cardsArray, setCardsArray] = useState([]);
  const [rightAnswer, setRightAnswer] = useState(0);
  const [points, setPoints] = useState(0);

  const tempArray = useMemo(
    () =>
      Array.from({ length: numberOfRows }, (item, id) => {
        console.log("Belépett a usememo-ba.");
        return Array.from({ length: numberOfColumns }, (item, idx) => {
          return {
            showCard: true,
            id: 100 * id + idx,
          };
        });
      }),
    [roundIndex, numberOfRows],
  );

  useEffect(() => {
    console.log("Belépett a useEffect-be");

    fetch("http://localhost:6001")
      .then((res) => res.json())
      .then((data) => {
        const kvizData = data.message[roundIndex];

        setNumberOfRows(kvizData.numberOfRows);
        setNumberOfColumns(kvizData.numberOfColumns);
        setQuestion(kvizData.question);
        setNumberOfTask(data.message.length);
        setRightAnswer(kvizData.rightAnswer);
      });
  }, [roundIndex]);

  useEffect(() => {
    setCardsArray(tempArray);
  }, [tempArray]);

  const handleNextButtonClick = () => {
    if (roundIndex === numberOfTask - 1) {
      setGameEnd(true);
    } else {
      setRoundIndex((prev) => prev + 1);
    }

    document.getElementById("check-icon").style.display = "none";
    document.getElementById("incorrect-icon").style.display = "none";
  };

  const handleClickOnCard = (id) => {
    setCardsArray((prev) =>
      prev.map((item, idx) => {
        return item.map((it, i) => {
          return it.id === id ? { ...it, showCard: !it.showCard } : it;
        });
      }),
    );
  };

  const handleCheckButtonClick = () => {
    let numberOfFlippedCards = 0;

    cardsArray.map((row, index) => {
      row.map((card, idx) => {
        card.showCard == false ? numberOfFlippedCards++ : null;
      });
    });

    setTimeout(() => {
      console.log("A numberofFlippedcards: ", numberOfFlippedCards);
      numberOfFlippedCards === rightAnswer
        ? (document.getElementById("check-icon").style.display = "block")
        : (document.getElementById("incorrect-icon").style.display = "block");
    }, 500);

    if (numberOfFlippedCards === rightAnswer) setPoints((prev) => prev + 1);
  };

  return (
    <>
      <div>
        <div className="control-icon-div" style={{ height: "70px" }}>
          <img
            src="../check-icon.png"
            id="check-icon"
            style={{ display: "none" }}
          />
          <img
            src="../incorrect-icon.png"
            id="incorrect-icon"
            style={{ display: "none" }}
          />
        </div>

        <p>Fordítsd meg a kártyák {question}</p>
        {cardsArray.map((item) => {
          return (
            <CardRowComponent
              numberOfColumns={numberOfColumns}
              cardRow={item}
              handleClickOnCard={handleClickOnCard}
            />
          );
        })}

        <button onClick={handleCheckButtonClick}>Check</button>
        <button onClick={handleNextButtonClick}>Next</button>
        <div>{gameEnd === true && <GameEndComponent points={points} />}</div>
      </div>
    </>
  );
}

export default App;
