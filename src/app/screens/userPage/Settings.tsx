import { ChangeEvent, useEffect, useState } from "react";
import { Box, Button, Stack } from "@mui/material";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import { useGlobals } from "../../hooks/useGlobals";
import { MemberUpdateInput } from "../../../lib/types/member";
import { Messages, serverApi } from "../../../lib/config";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../../lib/sweetAlert";
import MemberService from "../../services/MemberService";

export default function Settings() {
  const { authMember, setAuthMember } = useGlobals();

  const [memberImage, setMemberImage] = useState<string>(
    authMember?.memberImage
      ? `${serverApi}/${authMember.memberImage}`
      : "/icons/default-user.svg"
  );
  const [imageFile, setImageFile] = useState<File | undefined>(undefined);
  const [memberUpdateInput, setMemberUpdateInput] = useState<MemberUpdateInput>({
    memberNick: authMember?.memberNick ?? "",
    memberPhone: authMember?.memberPhone ?? "",
    memberAddress: authMember?.memberAddress ?? "",
    memberDesc: authMember?.memberDesc ?? "",
  });

  // authMember backend'dan yangilanib kelsa, formani ham yangilaymiz
  useEffect(() => {
    if (!authMember) return;
    setMemberUpdateInput({
      memberNick: authMember.memberNick ?? "",
      memberPhone: authMember.memberPhone ?? "",
      memberAddress: authMember.memberAddress ?? "",
      memberDesc: authMember.memberDesc ?? "",
    });
    setMemberImage(
      authMember.memberImage
        ? `${serverApi}/${authMember.memberImage}`
        : "/icons/default-user.svg"
    );
  }, [authMember]);

  /** HANDLERS **/
  const inputHandler = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setMemberUpdateInput({ ...memberUpdateInput, [name]: value });
  };

  const imageHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      sweetErrorHandling(new Error(Messages.error5)).then();
      return;
    }
    setImageFile(file);
    setMemberImage(URL.createObjectURL(file)); // oldindan ko'rish
  };

  const submitHandler = async () => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      if (
        memberUpdateInput.memberNick?.trim() === "" ||
        memberUpdateInput.memberPhone?.trim() === ""
      )
        throw new Error(Messages.error3);

      const member = new MemberService();
      const result = await member.updateMember(memberUpdateInput, imageFile);
      setAuthMember(result);
      setImageFile(undefined);

      await sweetTopSmallSuccessAlert("Modified successfully!", 1200);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <Box className="settings">
      <Stack className="settings-image" direction="row">
        <img src={memberImage} alt="profile" />
        <Stack className="upload-box">
          <span className="upload-title">Profile image</span>
          <span className="upload-hint">JPG, PNG or WEBP</span>
          <Button component="label" variant="outlined" className="upload-button">
            <CloudUploadOutlinedIcon /> Upload
            <input type="file" hidden accept="image/*" onChange={imageHandler} />
          </Button>
        </Stack>
      </Stack>

      <Stack className="settings-row" direction="row">
        <label className="field">
          <span>Username</span>
          <input name="memberNick" value={memberUpdateInput.memberNick} onChange={inputHandler} />
        </label>
        <label className="field">
          <span>Phone</span>
          <input name="memberPhone" value={memberUpdateInput.memberPhone} onChange={inputHandler} />
        </label>
      </Stack>

      <label className="field">
        <span>Address</span>
        <input
          name="memberAddress"
          value={memberUpdateInput.memberAddress}
          onChange={inputHandler}
          placeholder="Gangnam-gu, Seoul"
        />
      </label>

      <label className="field">
        <span>Description</span>
        <textarea
          name="memberDesc"
          rows={4}
          value={memberUpdateInput.memberDesc}
          onChange={inputHandler}
          placeholder="Tell us about your sport"
        />
      </label>

      <Stack className="settings-save" direction="row">
        <Button variant="contained" className="save-button" onClick={submitHandler}>
          Save changes
        </Button>
      </Stack>
    </Box>
  );
}
