import styled from "styled-components";
import dice1 from "../assets/dice1.png";
import dice2 from "../assets/dice2.png";
import dice3 from "../assets/dice3.png";
import dice4 from "../assets/dice4.png";
import dice5 from "../assets/dice5.png";
import dice6 from "../assets/dice6.png";

const RollDice = ({ currentDice, rollDice }) => {
  const diceImages = {
    1: dice1,
    2: dice2,
    3: dice3,
    4: dice4,
    5: dice5,
    6: dice6,
  };

  return (
    <DiceWrapper onClick={rollDice}>
      <img
        src={diceImages[currentDice]}
        alt={`Dice showing ${currentDice}`}
      />
      <p>Click on Dice to Roll</p>
    </DiceWrapper>
  );
};

export default RollDice;

const DiceWrapper = styled.div`
  padding: 40px 30px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;

  img {
    width: 180px;
    height: 180px;
    transition: transform 0.4s ease;
    user-select: none;
  }

  &:hover {
    transform: scale(1.08);
  }

  &:hover img {
    transform: rotate(20deg) scale(1.1);
  }

  p {
    margin-top: 20px;
    font-size: 22px;
    font-weight: 600;
    color: #333;
  }
`;