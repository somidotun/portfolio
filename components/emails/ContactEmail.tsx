import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

type ContactEmailProps = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export function ContactEmail({
  name,
  email,
  subject,
  message,
}: ContactEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>New portfolio message from {name}</Preview>
      <Body
        style={{
          backgroundColor: "#f8fafc",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "24px",
        }}
      >
        <Container
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            border: "1px solid #e2e8f0",
            padding: "32px",
            maxWidth: "560px",
          }}
        >
          <Heading
            style={{
              fontSize: "20px",
              fontWeight: 700,
              color: "#0f172a",
              margin: "0 0 16px",
            }}
          >
            New Portfolio Inquiry
          </Heading>
          <Section style={{ marginBottom: "16px" }}>
            <Text style={{ margin: "4px 0", color: "#334155", fontSize: "14px" }}>
              <strong>From:</strong> {name} ({email})
            </Text>
            <Text style={{ margin: "4px 0", color: "#334155", fontSize: "14px" }}>
              <strong>Subject:</strong> {subject}
            </Text>
          </Section>
          <Hr style={{ borderColor: "#e2e8f0", margin: "16px 0" }} />
          <Text
            style={{
              color: "#1e293b",
              fontSize: "15px",
              lineHeight: "1.6",
              whiteSpace: "pre-wrap",
            }}
          >
            {message}
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
