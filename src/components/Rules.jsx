import styled from "styled-components";

const Rules = () => {
  return (
    <RulesContainer>
      <h2>How to Play</h2>
      <div className="text">
        <p>1. Select any number from 1 to 6</p>
        <p>2. Click on the dice to roll</p>
        <p>3. If your selected number matches the dice → You get +dice points</p>
        <p>4. If wrong → -2 points will be deducted</p>
      </div>
    </RulesContainer>
  );
};

export default Rules;

const RulesContainer = styled.div`
  max-width: 800px;
  margin: 40px auto;
  padding: 30px;
  background-color: #fbf1f1;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);

  h2 {
    font-size: 28px;
    text-align: center;
    margin-bottom: 20px;
    color: #333;
  }

  .text {
    font-size: 18px;
    line-height: 1.8;
    color: #444;

    p {
      margin: 12px 0;
    }
  }
`;