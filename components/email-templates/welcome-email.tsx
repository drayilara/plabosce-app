import {
  Body,
  Button,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Preview,
  Section,
  Text,
} from '@react-email/components';

interface PlabosceWelcomeEmailProps {
  userFirstname: string;
}

const PlabosceWelcomeEmail = ({
  userFirstname,
}: PlabosceWelcomeEmailProps) => (
  <Html>
    <Head />
    <Body style={main}>
      <Preview>
        Welcome to Plabosce.
      </Preview>
      <Container style={container}>
        <Img
          src={`https://nnzmrdkuubyzxdyhkdng.supabase.co/storage/v1/object/public/payload-cms//Logo.png`}
          width="170"
          height="50"
          alt="Plabosce"
          style={logo}
        />
        <Text style={paragraph}>Hi {userFirstname},</Text>
        <Text style={paragraph}>
          Welcome to Plabosce, the PLAB perform that brings world class exam preparation into your pocket.
        </Text>
        <Section style={btnContainer}>
          <Button style={button} href="https://plabosce.com/dashboard">
            Go to your dashboard
          </Button>
        </Section>
        <Text style={paragraph}>
          Best,
          <br />
          The Plabosce team.
        </Text>
        <Hr style={hr} />
      </Container>
    </Body>
  </Html>
);

PlabosceWelcomeEmail.PreviewProps = {
  userFirstname: '',
} as PlabosceWelcomeEmailProps;

export default PlabosceWelcomeEmail;









const main = {
  backgroundColor: '#ffffff',
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif',
};

const container = {
  margin: '0 auto',
  padding: '20px 0 48px',
};

const logo = {
  margin: '0 auto',
};

const paragraph = {
  fontSize: '16px',
  lineHeight: '26px',
};

const btnContainer = {
  textAlign: 'center' as const,
};

const button = {
  backgroundColor: '#5F51E8',
  borderRadius: '3px',
  color: '#fff',
  fontSize: '16px',
  textDecoration: 'none',
  textAlign: 'center' as const,
  display: 'block',
  padding: '12px',
};

const hr = {
  borderColor: '#cccccc',
  margin: '20px 0',
};

const footer = {
  color: '#8898aa',
  fontSize: '12px',
};
