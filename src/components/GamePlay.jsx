import { useState } from "react";
import styled from "styled-components";
import NumberSelector from "./NumberSelector";
import TotalScore from "./TotalScore";
import RollDice from "./RoleDice";
import Rules from "./Rules";

const GamePlay = () => {
  const [score, setScore] = useState(0);
  const [selectedNumber, setSelectedNumber] = useState(null);
  const [currentDice, setCurrentDice] = useState(1);
  const [error, setError] = useState("");
  const [showRules, setShowRules] = useState(false);

  const generateRandomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min) + min);
  };

  const rollDice = () => {
    if (!selectedNumber) {
      setError("You have not selected any number");
      return;
    }

    const randomNumber = generateRandomNumber(1, 7);
    setCurrentDice(randomNumber);

    if (selectedNumber === randomNumber) {
      setScore((prev) => prev + randomNumber);
    } else {
      setScore((prev) => prev - 2);
    }

    setSelectedNumber(null);   // Reset selection after roll
    setError("");              // Clear error
  };

  const resetScore = () => {
    setScore(0);
    setSelectedNumber(null);
    setError("");
  };

  const toggleRules = () => {
    setShowRules((prev) => !prev);
  };

  return (
    <MainContainer>
      <TopSection>
        <TotalScore score={score} />
        <NumberSelector
          error={error}
          setError={setError}
          selectedNumber={selectedNumber}
          setSelectedNumber={setSelectedNumber}
        />
      </TopSection>

      <RollDice currentDice={currentDice} rollDice={rollDice} />

      <div className="btns">
        <Button onClick={resetScore}>Reset Score</Button>
        <Button onClick={toggleRules}>
          {showRules ? "Hide Rules" : "Show Rules"}
        </Button>
      </div>

      {showRules && <Rules />}
    </MainContainer>
  );
};

export default GamePlay;

// ==================== Styled Components ====================

const MainContainer = styled.div`
  min-height: 100vh;
  padding: 40px 20px;
  background: linear-gradient(135deg, #f5f7fa, #c3cfe2);
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const TopSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
  max-width: 1200px;
  gap: 40px;
  margin-bottom: 60px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 50px;
  }
`;

const Button = styled.button`
  padding: 14px 28px;
  font-size: 18px;
  font-weight: 600;
  background-color: #4a4a4a;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  margin: 0 10px;
  transition: all 0.3s ease;

  &:hover {
    background-color: #222;
    transform: translateY(-2px);
  }

  &:active {
    transform: scale(0.97);
  }
`;