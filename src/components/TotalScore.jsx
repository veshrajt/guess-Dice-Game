import styled from "styled-components";

const TotalScore = ({ score }) => {
  return (
    <ScoreContainer>
      <h1>{score}</h1>
      <p>Your Total Score</p>
    </ScoreContainer>
  );
};

export default TotalScore;

const ScoreContainer = styled.div`
  text-align: center;

  h1 {
    font-size: 72px;
    font-weight: 700;
    margin: 0;
    line-height: 1;
    color: #222;
  }

  p {
    font-size: 24px;
    font-weight: 600;
    color: #555;
    margin-top: 8px;
  }
`;