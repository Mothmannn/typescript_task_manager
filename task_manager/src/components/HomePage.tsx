//Home-page.tsx
import { Col, Container, Card, Button } from "react-bootstrap";
import LoginButton from "./LoginButton";
import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";

const HomePage: React.FC = () => {
  const { isAuthenticated } = useAuth0();
  const navigate = useNavigate();
  const handleToDashboard = () => navigate("/dashboard");
  return (
    <Container
      fluid
      className="min-vh-100 d-flex justify-content-center align-items-center bg-light"
    >
      <Col xs="auto">
        <Card
          bg="light"
          text="dark"
          className="shadow-sm"
          style={{ width: "30rem" }}
        >
          <Card.Body className="text-center">
            <Card.Title>
              <h1>Welcome to the Task Manager App!</h1>
            </Card.Title>
            <p>Please log in to continue.</p>
            {!isAuthenticated && <LoginButton />}
            {isAuthenticated && <p>You are logged in. Go to Dashboard.</p>}
            {isAuthenticated && (
              <Button onClick={handleToDashboard} variant="primary">
                Go to Dashboard
              </Button>
            )}
          </Card.Body>
        </Card>
      </Col>
    </Container>
  );
};

export default HomePage;
