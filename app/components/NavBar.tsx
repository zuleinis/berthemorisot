import { IconButton, Tooltip } from "@mui/material";
import ViewTimelineIcon from "@mui/icons-material/ViewTimeline";
import ThreeDRotationIcon from "@mui/icons-material/ThreeDRotation";
import VideoLibraryIcon from "@mui/icons-material/VideoLibrary";
import RestartAltIcon from "@mui/icons-material/RestartAlt";

export const NavBar = () => {
  return (
    <nav
      aria-label="Page sections"
      className="fixed left-1 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-1"
    >
      <Tooltip title="Timeline" placement="right">
        <IconButton
          color="primary"
          component="a"
          href="#timeline"
          aria-label="Timeline"
        >
          <ViewTimelineIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="3D Gallery" placement="right">
        <IconButton
          color="primary"
          component="a"
          href="#gallery"
          aria-label="3D Gallery"
        >
          <ThreeDRotationIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="Videos" placement="right">
        <IconButton
          color="primary"
          component="a"
          href="#videos"
          aria-label="Videos"
        >
          <VideoLibraryIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="Back to start" placement="right">
        <IconButton
          color="primary"
          aria-label="Back to start"
          size="small"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <RestartAltIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </nav>
  );
};
