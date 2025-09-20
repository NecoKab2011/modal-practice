import { Component } from "react";
import {
  Backdrop,
  ModalContent,
  OpenButton,
  CloseButton,
  Form,
  Input,
  SubmitButton,
  Title,
} from "./Modal";

class Modal extends Component {
  state = {
    isOpen: false,
    name: "",
    email: "",
    password: "",
  };

  openModal = () => {
    this.setState({ isOpen: true });
  };

  closeModal = () => {
    this.setState({ isOpen: false });
  };

  handleKeyDown = (e) => {
    if (e.key === "Escape" || e.keyCode === 27) {
      this.closeModal();
    }
  };

  componentDidMount() {
    document.addEventListener("keydown", this.handleKeyDown);
  }

  componentWillUnmount() {
    document.removeEventListener("keydown", this.handleKeyDown);
  }

   handleChange = (e) => {
    e.preventDefault();
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    alert(`Реєстрація успішна!`);

    this.setState({
      isOpen: false,
      name: "",
      email: "",
    });
  };

  render() {
    const { isOpen, name, email} = this.state;

    return (
      <>
        <OpenButton onClick={this.openModal}>Відкрити форму реєстрації</OpenButton>

        {isOpen && (
          <Backdrop onClick={this.closeModal}>
            <ModalContent>
              <Title>Реєстрація</Title>
              <Form onSubmit={this.handleSubmit}>
                <Input
                  type="text"
                  name="name"
                  value={name}
                  placeholder="Ваше ім’я"
                  onChange={this.handleChange}
                  required
                />
                <Input
                  type="email"
                  name="email"
                  value={email}
                  placeholder="Email"
                  onChange={this.handleChange}
                  required
                />
                <SubmitButton type="submit">Зареєструватися</SubmitButton>
              </Form>
              <CloseButton onClick={this.closeModal}>Закрити</CloseButton>
            </ModalContent>
          </Backdrop>
        )}
      </>
    );
  }
}

export default Modal;
