import styled from 'styled-components';
import DiceImage from '../assets/Dice.png';

const StartGame = ({ toggle }) => {
  return (
    <Container>
      <img src={DiceImage} alt="Dice" />
      <div>
        <Title>DICE GAME</Title>
        <Button onClick={toggle}>Play Now</Button>
      </div>
    </Container>
  );
};

export default StartGame;

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 40px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 68px;
  font-weight: 900;
  letter-spacing: 4px;
  margin: 0;
`;

const Button = styled.button`
  padding: 16px 48px;
  font-size: 22px;
  font-weight: 700;
  background-color: white;
  color: #333;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: #f0f0f0;
    transform: translateY(-4px);
  }
`;