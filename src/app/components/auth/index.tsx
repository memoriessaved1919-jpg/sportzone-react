import { ChangeEvent, KeyboardEvent, useState } from "react";
import { Backdrop, Box, Button, Fade, IconButton, Modal, Stack } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Messages } from "../../../lib/config";
import { LoginInput, MemberInput } from "../../../lib/types/member";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import MemberService from "../../services/MemberService";
import { useGlobals } from "../../hooks/useGlobals";
import "../../../css/auth.css";

interface AuthenticationModalProps {
  signupOpen: boolean;
  loginOpen: boolean;
  handleSignupClose: () => void;
  handleLoginClose: () => void;
}

export default function AuthenticationModal(props: AuthenticationModalProps) {
  const { signupOpen, loginOpen, handleSignupClose, handleLoginClose } = props;
  const { setAuthMember } = useGlobals();

  const [memberNick, setMemberNick] = useState<string>("");
  const [memberPhone, setMemberPhone] = useState<string>("");
  const [memberPassword, setMemberPassword] = useState<string>("");

  /** HANDLERS **/
  const handleUsername = (e: ChangeEvent<HTMLInputElement>) => {
    setMemberNick(e.target.value);
  };

  const handlePhone = (e: ChangeEvent<HTMLInputElement>) => {
    setMemberPhone(e.target.value);
  };

  const handlePassword = (e: ChangeEvent<HTMLInputElement>) => {
    setMemberPassword(e.target.value);
  };

  const handlePasswordKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    if (signupOpen) handleSignupRequest().then();
    else if (loginOpen) handleLoginRequest().then();
  };

  const resetForm = () => {
    setMemberNick("");
    setMemberPhone("");
    setMemberPassword("");
  };

  const handleSignupRequest = async () => {
    try {
      const isFulfill =
        memberNick.trim() !== "" &&
        memberPhone.trim() !== "" &&
        memberPassword !== "";
      if (!isFulfill) throw new Error(Messages.error3);

      const signupInput: MemberInput = {
        memberNick: memberNick.trim(),
        memberPhone: memberPhone.trim(),
        memberPassword,
      };

      const member = new MemberService();
      const result = await member.signup(signupInput);

      // Saving authenticated user
      setAuthMember(result);
      resetForm();
      handleSignupClose();
    } catch (err) {
      console.log(err);
      handleSignupClose();
      sweetErrorHandling(err).then();
    }
  };

  const handleLoginRequest = async () => {
    try {
      const isFulfill = memberNick.trim() !== "" && memberPassword !== "";
      if (!isFulfill) throw new Error(Messages.error3);

      const loginInput: LoginInput = {
        memberNick: memberNick.trim(),
        memberPassword,
      };

      const member = new MemberService();
      const result = await member.login(loginInput);

      // Saving authenticated user
      setAuthMember(result);
      resetForm();
      handleLoginClose();
    } catch (err) {
      console.log(err);
      handleLoginClose();
      sweetErrorHandling(err).then();
    }
  };

  return (
    <div>
      {/* SIGNUP */}
      <Modal
        open={signupOpen}
        onClose={handleSignupClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{ backdrop: { timeout: 400 } }}
        className="auth-modal"
      >
        <Fade in={signupOpen}>
          <Stack className="auth-box" direction="row">
            <Stack className="auth-side">
              <Box className="auth-logo">
                SPORT<b>ZONE</b>
              </Box>
              <Box className="auth-side-title">
                Join the
                <br />
                team.
              </Box>
              <Box className="auth-side-text">
                Create an account to order gear, earn points and track your
                deliveries.
              </Box>
            </Stack>

            <Stack className="auth-form">
              <IconButton className="auth-close" onClick={handleSignupClose} aria-label="Close">
                <CloseIcon />
              </IconButton>
              <Box className="auth-title">Sign up</Box>

              <label className="field">
                <span>Username</span>
                <input value={memberNick} onChange={handleUsername} placeholder="martin10" />
              </label>
              <label className="field">
                <span>Phone</span>
                <input value={memberPhone} onChange={handlePhone} placeholder="010-1234-5678" />
              </label>
              <label className="field">
                <span>Password</span>
                <input
                  type="password"
                  value={memberPassword}
                  onChange={handlePassword}
                  onKeyDown={handlePasswordKeyDown}
                />
              </label>

              <Button variant="contained" className="auth-button" onClick={handleSignupRequest}>
                Create account <span className="btn-arrow">→</span>
              </Button>
            </Stack>
          </Stack>
        </Fade>
      </Modal>

      {/* LOGIN */}
      <Modal
        open={loginOpen}
        onClose={handleLoginClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{ backdrop: { timeout: 400 } }}
        className="auth-modal"
      >
        <Fade in={loginOpen}>
          <Stack className="auth-box" direction="row">
            <Stack className="auth-side">
              <Box className="auth-logo">
                SPORT<b>ZONE</b>
              </Box>
              <Box className="auth-side-title">
                Welcome
                <br />
                back.
              </Box>
              <Box className="auth-side-text">
                Log in to see your orders and continue shopping.
              </Box>
            </Stack>

            <Stack className="auth-form">
              <IconButton className="auth-close" onClick={handleLoginClose} aria-label="Close">
                <CloseIcon />
              </IconButton>
              <Box className="auth-title">Log in</Box>

              <label className="field">
                <span>Username</span>
                <input value={memberNick} onChange={handleUsername} />
              </label>
              <label className="field">
                <span>Password</span>
                <input
                  type="password"
                  value={memberPassword}
                  onChange={handlePassword}
                  onKeyDown={handlePasswordKeyDown}
                />
              </label>

              <Button variant="contained" className="auth-button" onClick={handleLoginRequest}>
                Log in <span className="btn-arrow">→</span>
              </Button>
            </Stack>
          </Stack>
        </Fade>
      </Modal>
    </div>
  );
}
