import styled from "styled-components";

export const Backdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 1550px;
  height: 750px;
  background: rgba(0, 0, 0, 0.6);
  z-index: 1000;
`;

export const ModalContent = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  min-width: 320px;
  min-height: 150px;
`;

export const Title = styled.h2`
  display: flex;
  justify-content: center;
  font-size: 18px;
  font-family: sans-serif;
`;

export const OpenButton = styled.button`
  margin-left: 630px;
  padding: 12px 15px;
  font-size: 18px;
  border-radius: 15px;
  border: none;
  cursor: pointer;
  background: rgb(12, 202, 5);
  color: white;
  transition: background 0.2s;

  &:hover {
    background: green;
  }
`;

export const CloseButton = styled.button`
  margin-top: 20px;
  padding: 10px 15px;
  font-size: 16px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  background: red;
  color: white;
  transition: background 0.2s;

  &:hover {
    background: rgb(236, 0, 0);
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

export const Input = styled.input`
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 10px;
  font-size: 16px;
`;

export const SubmitButton = styled.button`
  padding: 10px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  color: white;
  font-size: 16px;
  margin-top: 10px;
  background: rgb(12, 202, 5);
  color: white;
  transition: background 0.2s;

  &:hover {
    background: green;
  }
`;
