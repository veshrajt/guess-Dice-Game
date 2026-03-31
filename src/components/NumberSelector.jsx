import styled from "styled-components";

const NumberSelector = ({ error, setError, selectedNumber, setSelectedNumber }) => {
  const arrNumber = [1, 2, 3, 4, 5, 6];

  const numberselectorHandler = (value) => {
    setSelectedNumber(value);
    setError("");
  };

  return (
    <NumberSelectorContainer>
      <p className="error">{error}</p>
      <div className="flex">
        {arrNumber.map((value) => (
          <Box
            key={value}
            $isSelected={value === selectedNumber}
            onClick={() => numberselectorHandler(value)}
          >
            {value}
          </Box>
        ))}
      </div>
      <p>Select Number</p>
    </NumberSelectorContainer>
  );
};

export default NumberSelector;

const NumberSelectorContainer = styled.div`
  text-align: center;

  .error {
    color: #ff4d4d;
    font-weight: 600;
    min-height: 28px;
    margin-bottom: 10px;
  }

  .flex {
    display: flex;
    gap: 24px;
    margin-bottom: 20px;
    justify-content: center;
    flex-wrap: wrap;
  }

  p {
    font-size: 24px;
    font-weight: 700;
    color: #333;
  }
`;

const Box = styled.div`
  height: 72px;
  width: 72px;
  border: 2px solid #333;
  display: grid;
  place-items: center;
  font-size: 28px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  border-radius: 8px;
  background-color: ${(props) => (props.$isSelected ? "#222" : "white")};
  color: ${(props) => (props.$isSelected ? "white" : "#222")};

  &:hover {
    background-color: #444;
    color: white;
  }
`;