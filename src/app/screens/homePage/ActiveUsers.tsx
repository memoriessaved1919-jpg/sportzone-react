import { Box, Container, Stack } from "@mui/material";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";

// 16-bosqichda backenddagi /member/top-users API bilan almashadi
const activeUsers = [
  { memberNick: "Martin", memberPoints: 42, memberImage: "/icons/default-user.svg" },
  { memberNick: "Jisoo", memberPoints: 37, memberImage: "/icons/default-user.svg" },
  { memberNick: "Aziz", memberPoints: 31, memberImage: "/icons/default-user.svg" },
  { memberNick: "Minho", memberPoints: 26, memberImage: "/icons/default-user.svg" },
];

export default function ActiveUsers() {
  return (
    <div className="active-users-frame">
      <Container>
        <Stack className="section-head" direction="row">
          <Box className="section-title light">
            Top <span>players</span>
          </Box>
          <Box className="section-sub">Most active SportZone members</Box>
        </Stack>

        {activeUsers.length !== 0 ? (
          <Box className="users-grid">
            {activeUsers.map((member, index) => (
              <Stack className="user-card" key={member.memberNick}>
                <Box className="user-rank">#{index + 1}</Box>
                <img className="user-img" src={member.memberImage} alt={member.memberNick} />
                <Box className="user-nick">{member.memberNick}</Box>
                <Box className="user-points">
                  <EmojiEventsOutlinedIcon sx={{ fontSize: 18 }} />
                  {member.memberPoints} points
                </Box>
              </Stack>
            ))}
          </Box>
        ) : (
          <Box className="no-data">No active users!</Box>
        )}
      </Container>
    </div>
  );
}
