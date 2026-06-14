import { Link } from "react-router";
import Button from "../../components/Button/Button";
import { Container, H1, Paragraph, DivButton } from "./HomePage.js";

export default function HomePage(){
    return (
        <Container>
            <H1>
                Entre na sua rota de evolução como dev.
            </H1>

            <Paragraph>
                Crie trilhas com IA, acompanhe seu progresso e desbloqueie badges conforme avança.
            </Paragraph>

            <DivButton>
                <Button to="/login" > Entrar na minha conta </Button>
                <Button to="/register" variant="secondary"> Criar Conta </Button>
            </DivButton>
        </Container>
    );
}