import { ChangeEvent, useState } from "react";
import { Box, Button, Stack } from "@mui/material";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";

interface SettingsProps {
  memberNick: string;
  memberPhone: string;
  memberAddress: string;
  memberDesc: string;
  memberImage: string;
}

export default function Settings(props: SettingsProps) {
  const [memberImage, setMemberImage] = useState<string>(props.memberImage);
  const [form, setForm] = useState({
    memberNick: props.memberNick,
    memberPhone: props.memberPhone,
    memberAddress: props.memberAddress,
    memberDesc: props.memberDesc,
  });

  /** HANDLERS **/
  const inputHandler = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const imageHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      alert("Please upload only jpg, png or webp images!");
      return;
    }
    // faqat brauzerda oldindan ko'rish uchun vaqtinchalik URL
    setMemberImage(URL.createObjectURL(file));
  };

  const submitHandler = () => {
    // 19-bosqichda POST /member/update API'ga yuboriladi
    console.log("Settings form:", form);
  };

  return (
    <Box className="settings">
      <Stack className="settings-image" direction="row">
        <img src={memberImage} alt="profile" />
        <Stack className="upload-box">
          <span className="upload-title">Profile image</span>
          <span className="upload-hint">JPG, PNG or WEBP</span>
          <Button
            component="label"
            variant="outlined"
            className="upload-button"
          >
            <CloudUploadOutlinedIcon /> Upload
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={imageHandler}
            />
          </Button>
        </Stack>
      </Stack>

      <Stack className="settings-row" direction="row">
        <label className="field">
          <span>Username</span>
          <input
            name="memberNick"
            value={form.memberNick}
            onChange={inputHandler}
          />
        </label>
        <label className="field">
          <span>Phone</span>
          <input
            name="memberPhone"
            value={form.memberPhone}
            onChange={inputHandler}
          />
        </label>
      </Stack>

      <label className="field">
        <span>Address</span>
        <input
          name="memberAddress"
          value={form.memberAddress}
          onChange={inputHandler}
        />
      </label>

      <label className="field">
        <span>Description</span>
        <textarea
          name="memberDesc"
          rows={4}
          value={form.memberDesc}
          onChange={inputHandler}
        />
      </label>

      <Stack className="settings-save" direction="row">
        <Button
          variant="contained"
          className="save-button"
          onClick={submitHandler}
        >
          Save changes
        </Button>
      </Stack>
    </Box>
  );
}
