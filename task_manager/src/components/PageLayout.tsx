
import { Col, Container } from "react-bootstrap";
import NavBar from "./NavBar";
import NavBarButtons from "./NavBarButtons";

type PageLayoutProps = {
  children?: React.ReactNode;
};

const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  return (
    <Container>
      <Col>
        <NavBar />
      </Col>
      <h1>Task Manager</h1>
      {children}
      <footer className='p-5'>
        <NavBarButtons />
      </footer>
    </Container>
  );
};

export default PageLayout;
