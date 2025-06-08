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

const HitLimitDay1 = ({ userFirstname }: { userFirstname: string }) => (
  <Html>
    <Head />
    <Body style={main}>
      <Preview>You’ve reached your free limit on Plabosce</Preview>
      <Container style={container}>
        <Img
          src="https://nnzmrdkuubyzxdyhkdng.supabase.co/storage/v1/object/public/payload-cms//Logo.png"
          width="170"
          height="50"
          alt="Plabosce"
          style={logo}
        />
        <Text style={paragraph}>Hi {userFirstname},</Text>
        <Text style={paragraph}>
          You just used the last free station on your account. Upgrade now to
          unlock unlimited practice and keep your momentum going.
        </Text>
        <Section style={btnContainer}>
          <Button style={button} href="https://plabosce.com">
            See plans &amp; pricing
          </Button>
        </Section>
        <Text style={paragraph}>The Plabosce Team</Text>
        <Hr style={hr} />
      </Container>
    </Body>
  </Html>
);



HitLimitDay1.PreviewProps = {
  userFirstname: '',
};

export default HitLimitDay1;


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
