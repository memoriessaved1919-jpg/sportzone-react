import { Box, Container, Stack } from "@mui/material";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import { retrieveTopUsers } from "./selector";
import { serverApi } from "../../../lib/config";
import { Member } from "../../../lib/types/member";

/** REDUX SLICE & SELECTOR **/
const topUsersRetriever = createSelector(retrieveTopUsers, (topUsers) => ({
  topUsers,
}));

export default function ActiveUsers() {
  const { topUsers } = useSelector(topUsersRetriever);

  return (
    <div className="active-users-frame">
      <Container>
        <Stack className="section-head" direction="row">
          <Box className="section-title light">
            Top <span>players</span>
          </Box>
          <Box className="section-sub">Most active SportZone members</Box>
        </Stack>

        {topUsers.length !== 0 ? (
          <Box className="users-grid">
            {topUsers.map((member: Member, index: number) => {
              const imagePath = member.memberImage
                ? `${serverApi}/${member.memberImage}`
                : "/icons/default-user.svg";
              return (
                <Stack className="user-card" key={member._id}>
                  <Box className="user-rank">#{index + 1}</Box>
                  <img className="user-img" src={imagePath} alt={member.memberNick} />
                  <Box className="user-nick">{member.memberNick}</Box>
                  <Box className="user-points">
                    <EmojiEventsOutlinedIcon sx={{ fontSize: 18 }} />
                    {member.memberPoints} points
                  </Box>
                </Stack>
              );
            })}
          </Box>
        ) : (
          <Box className="no-data">No active users yet!</Box>
        )}
      </Container>
    </div>
  );
}
