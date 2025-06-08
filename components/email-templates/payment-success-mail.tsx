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

interface PlaboscePaymentSuccessEmailProps {
  userFirstname: string;
}

const PlaboscePaymentSuccessEmail = ({
  userFirstname,
}: PlaboscePaymentSuccessEmailProps) => (
  <Html>
    <Head />
    <Body style={main}>
      <Preview>Thank you for your purchase!</Preview>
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
          Thank you for upgrading! Your support helps us keep adding new stations and features.
        </Text>
        <Section style={btnContainer}>
          <Button style={button} href="https://plabosce.com/dashboard">
            Go to your dashboard
          </Button>
        </Section>
        {/* {referralCode && (
          <>
            <Text style={paragraph}>
              Share Plabosce with friends and give them £5 off:
            </Text>
            <Section>
              <Text style={codeStyle}>{referralCode}</Text>
            </Section>
          </>
        )} */}
        <Text style={paragraph}>
          If you have any questions, reply to this email—we’re here to help!
        </Text>
        <Text style={paragraph}>
          Best,
          <br />
          The Plabosce Team
        </Text>
        <Hr style={hr} />
        <Text style={footer}>
          &copy; {new Date().getFullYear()} Plabosce. All rights reserved.
        </Text>
      </Container>
    </Body>
  </Html>
);

PlaboscePaymentSuccessEmail.PreviewProps = {
  userFirstname: "",
};

export default PlaboscePaymentSuccessEmail;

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
  textAlign: "center" as const,
};

const codeStyle = {
  display: "inline-block",
  padding: "16px 4.5%",
  width: "90.5%",
  backgroundColor: "#f4f4f4",
  borderRadius: "5px",
  border: "1px solid #eee",
  color: "#333",
};
