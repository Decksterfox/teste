import './styles/Theme.css';
import './styles/Global.css';
import { Heading } from './components/Heading/Heading';
import { Container } from './components/Container';
export function App() {
  return (
    <>
      <Heading>Olá sistema</Heading>
      <Container>Logo</Container>
      <Container>Menu</Container>
    </>
  );
}
