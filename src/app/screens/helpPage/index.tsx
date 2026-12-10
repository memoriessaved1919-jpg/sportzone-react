import { ChangeEvent, SyntheticEvent, useState } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Container,
  Stack,
  Tab,
  Tabs,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { faq } from "../../../lib/data/faq";
import { terms } from "../../../lib/data/terms";
import "../../../css/help.css";

export default function HelpPage() {
  const [value, setValue] = useState<string>("1");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  /** HANDLERS **/
  const handleChange = (e: SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  const inputHandler = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitHandler = () => {
    // Hozircha backendda bu uchun API yo'q
    console.log("Contact form:", form);
  };

  return (
    <div className="help-page">
      <Container>
        <Box className="page-title">
          Help <span>center</span>
        </Box>

        <Tabs value={value} onChange={handleChange} className="help-tabs">
          <Tab label="FAQ" value="1" />
          <Tab label="Rules" value="2" />
          <Tab label="Contact" value="3" />
        </Tabs>

        {value === "1" && (
          <Stack className="faq-list">
            {faq.map((item) => (
              <Accordion
                key={item.question}
                className="faq-item"
                disableGutters
                elevation={0}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  {item.question}
                </AccordionSummary>
                <AccordionDetails>{item.answer}</AccordionDetails>
              </Accordion>
            ))}
          </Stack>
        )}

        {value === "2" && (
          <Stack className="rules-list">
            {terms.map((rule, index) => (
              <Stack className="rule-item" direction="row" key={rule}>
                <span className="rule-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p>{rule}</p>
              </Stack>
            ))}
          </Stack>
        )}

        {value === "3" && (
          <Stack className="contact-box">
            <Box className="contact-title">Send us a message</Box>
            <Stack className="contact-row" direction="row">
              <label className="field">
                <span>Name</span>
                <input
                  name="name"
                  value={form.name}
                  onChange={inputHandler}
                  placeholder="Your name"
                />
              </label>
              <label className="field">
                <span>Email</span>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={inputHandler}
                  placeholder="name@example.com"
                />
              </label>
            </Stack>
            <label className="field">
              <span>Message</span>
              <textarea
                name="message"
                rows={6}
                value={form.message}
                onChange={inputHandler}
                placeholder="How can we help?"
              />
            </label>
            <Stack direction="row" justifyContent="flex-end">
              <Button
                variant="contained"
                className="send-button"
                onClick={submitHandler}
              >
                Send <span className="btn-arrow">→</span>
              </Button>
            </Stack>
          </Stack>
        )}
      </Container>
    </div>
  );
}
