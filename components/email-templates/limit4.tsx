/* Hit-limit day-1 (“just hit”) ------------------------------------------ */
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
} from "@react-email/components";

/* Hit-limit day-4 reminder */
const HitLimitDay4 = ({ userFirstname }) => (
  <Html>
    <Head />
    <Body style={main}>
      <Preview>Unlock full practice on Plabosce</Preview>
      <Container style={container}>
        <Img
          src="https://nnzmrdkuubyzxdyhkdng.supabase.co/storage/v1/object/public/payload-cms//Logo.png"
          width="170"
          height="50"
          alt="Plabosce"
          style={logo}
        />
        <Text style={paragraph}>Hi&nbsp;{userFirstname},</Text>
        <Text style={paragraph}>
          Practice is the only way to pass the PLAB 2 exam.<br />
          Upgrade now to get:
        </Text>

        <Section>
          <ul style={{ paddingLeft: 20, margin: 0, fontSize: 16, lineHeight: '26px', marginBottom: "10px" }}>
            <li>✔&nbsp;400+ examiner-verified stations</li>
            <li>✔&nbsp;Instant scoring &amp; feedback</li>
            <li>✔&nbsp;2 full mock exams &amp; analytics</li>
          </ul>
        </Section>

        <Section style={btnContainer}>
          <Button style={button} href="https://plabosce.com/paywall">
            Resume with unlimited access
          </Button>
        </Section>

        <Text style={paragraph}>The Plabosce team.</Text>
        <Hr style={hr} />
      </Container>
    </Body>
  </Html>
);



HitLimitDay4.PreviewProps = {
  userFirstname: '',
};

export default HitLimitDay4;


const main = {
  backgroundColor: "#ffffff",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif',
};

const container = {
  margin: "0 auto",
  padding: "20px 0 48px",
};

const logo = {
  margin: "0 auto",
};

const paragraph = {
  fontSize: "16px",
  lineHeight: "26px",
};

const btnContainer = {
  textAlign: "center" as const,
};

const button = {
  backgroundColor: "#5F51E8",
  borderRadius: "3px",
  color: "#fff",
  fontSize: "16px",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "block",
  padding: "12px",
};

const hr = {
  borderColor: "#cccccc",
  margin: "20px 0",
};

const footer = {
  color: "#8898aa",
  fontSize: "12px",
};

const code = {
  display: "inline-block",
  padding: "16px 4.5%",
  width: "90.5%",
  backgroundColor: "#f4f4f4",
  borderRadius: "5px",
  border: "1px solid #eee",
  color: "#333",
};
