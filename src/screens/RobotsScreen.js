import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
} from "react";
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  Paper,
  Chip,
  Avatar,
  Button,
  Divider,
  TextField,
  InputAdornment,
  IconButton,
  Tooltip,
  Fade,
  Zoom,
  Collapse,
  Popper,
  ClickAwayListener,
  Menu,
  MenuItem,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  FormControl,
  InputLabel,
  Select,
  Checkbox,
  FormControlLabel,
  Switch,
  useTheme,
  useMediaQuery,
  styled,
} from "@mui/material";
import {
  SmartToy as RobotIcon,
  CheckCircle as CheckIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Battery90 as BatteryIcon,
  BatteryAlert as BatteryAlertIcon,
  BatteryFull as BatteryFullIcon,
  Speed as SpeedIcon,
  LocationOn as LocationIcon,
  Schedule as ScheduleIcon,
  History as HistoryIcon,
  Settings as SettingsIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  Refresh as RefreshIcon,
  NavigateNext as NavigateNextIcon,
  Search as SearchIcon,
  FilterList as FilterListIcon,
  Sort as SortIcon,
  MoreVert as MoreVertIcon,
  Favorite as FavoriteIcon,
  Share as ShareIcon,
  Download as DownloadIcon,
  Print as PrintIcon,
  Info as InfoIcon,
  Help as HelpIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  KeyboardArrowUp as KeyboardArrowUpIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Close as CloseIcon,
  ArrowDropDown as ArrowDropDownIcon,
  ArrowDropUp as ArrowDropUpIcon,
  ViewList as ViewListIcon,
  ViewModule as ViewModuleIcon,
  CloudUpload as CloudUploadIcon,
  CloudDownload as CloudDownloadIcon,
  Tune as TuneIcon,
  Clear as ClearIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

// AWS-style styled components with enhanced hover effects
const AwsPageContainer = styled(Box)(({ theme }) => ({
  width: "100%",
  maxWidth: "1200px",
  margin: "0 auto",
  padding: theme.spacing(3),
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2),
  },
}));

const AwsPageHeader = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),
  [theme.breakpoints.down("sm")]: {
    marginBottom: theme.spacing(3),
  },
}));

const AwsPageTitle = styled(Typography)(({ theme }) => ({
  fontSize: "1.8rem",
  fontWeight: 600,
  color: "#232f3e", // AWS dark blue
  marginBottom: theme.spacing(1),
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.5rem",
  },
}));

const AwsPageDescription = styled(Typography)(({ theme }) => ({
  fontSize: "1rem",
  color: "#545b64", // AWS text secondary
  maxWidth: 800,
  [theme.breakpoints.down("sm")]: {
    fontSize: "0.875rem",
  },
}));

// Enhanced AWS-style card with advanced hover effects
const AwsCard = styled(Card)(({ theme, isactive, ishovered }) => ({
  height: "100%",
  display: "flex",
  flexDirection: "column",
  borderRadius: "8px",
  transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  boxShadow:
    isactive === "true" || ishovered === "true"
      ? "0 0 0 2px #0073bb, 0 8px 16px rgba(0,0,0,0.1)"
      : "0 1px 2px rgba(0,0,0,0.05)",
  position: "relative",
  overflow: "hidden",
  border: "1px solid #eaeded",
  backgroundColor: "#ffffff",
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: "0 0 0 2px #0073bb, 0 8px 16px rgba(0,0,0,0.1)",
    "& .aws-card-arrow": {
      transform: "translateX(4px)",
      opacity: 1,
    },
    "& .aws-card-hover-content": {
      opacity: 1,
    },
  },
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    width: "4px",
    height: "0%",
    backgroundColor: "#FF9900", // AWS orange
    transition: "height 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)",
  },
  "&:hover::before": {
    height: "100%",
  },
  "&:active": {
    transform: "translateY(-1px)",
    boxShadow: "0 0 0 2px #0073bb, 0 4px 8px rgba(0,0,0,0.1)",
  },
}));

const AwsCardContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(2.5),
  height: "100%",
  display: "flex",
  flexDirection: "column",
  position: "relative",
  "&:last-child": {
    paddingBottom: theme.spacing(2.5),
  },
}));

const AwsCardCategory = styled(Typography)(({ theme }) => ({
  fontSize: "0.75rem",
  color: "#545b64", // AWS text secondary
  marginBottom: theme.spacing(1),
  fontWeight: 500,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
}));

const AwsCardTitle = styled(Typography)(({ theme }) => ({
  fontSize: "1.25rem",
  fontWeight: 600,
  marginBottom: theme.spacing(1),
  color: "#232f3e", // AWS dark blue
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.1rem",
  },
}));

const AwsCardDescription = styled(Typography)(({ theme }) => ({
  fontSize: "0.875rem",
  color: "#545b64", // AWS text secondary
  marginBottom: theme.spacing(2),
  lineHeight: 1.5,
}));

const AwsCardArrow = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  marginTop: "auto",
  transition:
    "transform 0.25s cubic-bezier(0.25, 0.8, 0.25, 1), opacity 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  opacity: 0.7,
  "& svg": {
    fontSize: "0.875rem",
    color: "#0073bb", // AWS blue
    transition: "transform 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  },
}));

// Enhanced AWS-style section header
const AwsSectionHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: theme.spacing(2),
  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    alignItems: "flex-start",
    "& > :first-of-type": {
      marginBottom: theme.spacing(1),
    },
  },
}));

const AwsSectionTitle = styled(Typography)(({ theme }) => ({
  fontSize: "1.1rem",
  fontWeight: 600,
  color: "#232f3e", // AWS dark blue
}));

// Enhanced AWS-style button with advanced hover and active states
const AwsButton = styled(Button)(({ theme, variant }) => ({
  textTransform: "none",
  fontWeight: 500,
  borderRadius: "4px",
  transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  padding: theme.spacing(0.75, 1.5),
  ...(variant === "contained" && {
    backgroundColor: "#FF9900", // AWS orange
    color: "#ffffff",
    "&:hover": {
      backgroundColor: "#e88b00",
      transform: "translateY(-1px)",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    },
    "&:active": {
      backgroundColor: "#d47e00",
      transform: "translateY(0)",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    },
  }),
  ...(variant === "outlined" && {
    borderColor: "#0073bb", // AWS blue
    color: "#0073bb",
    "&:hover": {
      borderColor: "#0073bb",
      backgroundColor: "rgba(0,115,187,0.05)",
      transform: "translateY(-1px)",
      boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
    },
    "&:active": {
      backgroundColor: "rgba(0,115,187,0.1)",
      transform: "translateY(0)",
      boxShadow: "none",
    },
  }),
  ...(variant === "text" && {
    color: "#0073bb", // AWS blue
    "&:hover": {
      backgroundColor: "rgba(0,115,187,0.05)",
      transform: "translateY(-1px)",
    },
    "&:active": {
      backgroundColor: "rgba(0,115,187,0.1)",
      transform: "translateY(0)",
    },
  }),
  "& .MuiButton-startIcon": {
    transition: "transform 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  },
  "& .MuiButton-endIcon": {
    transition: "transform 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  },
  "&:hover .MuiButton-endIcon": {
    transform: "translateX(2px)",
  },
}));

// Enhanced AWS-style tabs with smooth transitions
const AwsTabs = styled(Tabs)(({ theme }) => ({
  minHeight: 40,
  "& .MuiTabs-indicator": {
    backgroundColor: "#FF9900", // AWS orange
    height: 3,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
    transition: "all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)",
  },
  "& .MuiTabs-flexContainer": {
    borderBottom: "1px solid #eaeded",
  },
}));

const AwsTab = styled(Tab)(({ theme }) => ({
  textTransform: "none",
  minHeight: 40,
  fontWeight: 500,
  color: "#545b64",
  transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  "&.Mui-selected": {
    color: "#232f3e",
    fontWeight: 600,
  },
  "&:hover": {
    color: "#232f3e",
    backgroundColor: "rgba(234,237,237,0.3)",
  },
}));

// Enhanced AWS-style table
const AwsTable = styled(TableContainer)(({ theme }) => ({
  borderRadius: "8px",
  border: "1px solid #eaeded",
  overflow: "hidden",
  transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  "&:hover": {
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  },
  "& .MuiTableCell-head": {
    backgroundColor: "#f8f8f8",
    color: "#232f3e",
    fontWeight: 600,
    fontSize: "0.875rem",
    padding: theme.spacing(1.5, 2),
  },
  "& .MuiTableCell-body": {
    fontSize: "0.875rem",
    color: "#545b64",
    borderBottom: "1px solid #eaeded",
    padding: theme.spacing(1.5, 2),
  },
  "& .MuiTableRow-root": {
    transition: "background-color 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
    "&:hover": {
      backgroundColor: "rgba(0,115,187,0.02)",
    },
  },
}));

// Enhanced AWS-style refresh button with rotation animation
const AwsRefreshButton = styled(IconButton)(({ theme }) => ({
  color: "#0073bb",
  backgroundColor: "rgba(0,115,187,0.05)",
  transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  "&:hover": {
    backgroundColor: "rgba(0,115,187,0.1)",
    transform: "translateY(-1px)",
  },
  "&:active": {
    backgroundColor: "rgba(0,115,187,0.15)",
    transform: "translateY(0)",
  },
  "& svg": {
    transition: "transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)",
  },
  "&:hover svg": {
    transform: "rotate(180deg)",
  },
}));

// Enhanced AWS-style search field with animations
const AwsSearchField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
    borderRadius: "4px",
    backgroundColor: "#ffffff",
    "& fieldset": {
      borderColor: "#eaeded",
      transition: "border-color 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
    },
    "&:hover fieldset": {
      borderColor: "#0073bb",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#0073bb",
      borderWidth: "1px",
    },
    "&.Mui-focused": {
      boxShadow: "0 0 0 2px rgba(0,115,187,0.2)",
    },
  },
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1.5),
    fontSize: "0.875rem",
  },
  "& .MuiInputAdornment-root": {
    "& .MuiIconButton-root": {
      padding: theme.spacing(0.5),
      color: "#545b64",
      transition: "color 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
      "&:hover": {
        color: "#0073bb",
        backgroundColor: "transparent",
      },
    },
  },
}));

// Enhanced AWS-style filter button with dropdown animation
const AwsFilterButton = styled(Button)(({ theme, isactive }) => ({
  textTransform: "none",
  fontWeight: 500,
  borderRadius: "4px",
  transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  padding: theme.spacing(0.75, 1.5),
  borderColor: isactive === "true" ? "#0073bb" : "#eaeded",
  color: isactive === "true" ? "#0073bb" : "#545b64",
  backgroundColor: isactive === "true" ? "rgba(0,115,187,0.05)" : "#ffffff",
  "&:hover": {
    borderColor: "#0073bb",
    backgroundColor: "rgba(0,115,187,0.05)",
    transform: "translateY(-1px)",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  },
  "&:active": {
    backgroundColor: "rgba(0,115,187,0.1)",
    transform: "translateY(0)",
    boxShadow: "none",
  },
  "& .MuiButton-endIcon": {
    transition: "transform 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  },
  "&:hover .MuiButton-endIcon": {
    transform: "rotate(180deg)",
  },
}));

// Enhanced AWS-style filter dropdown
const AwsFilterDropdown = styled(Paper)(({ theme }) => ({
  borderRadius: "8px",
  boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
  border: "1px solid #eaeded",
  overflow: "hidden",
  width: 320,
  maxHeight: 400,
  overflowY: "auto",
  padding: theme.spacing(2),
}));

// Enhanced AWS-style filter chip
const AwsFilterChip = styled(Chip)(({ theme }) => ({
  borderRadius: "4px",
  height: 28,
  fontSize: "0.75rem",
  fontWeight: 500,
  backgroundColor: "rgba(0,115,187,0.1)",
  color: "#0073bb",
  transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  margin: theme.spacing(0.5),
  "&:hover": {
    backgroundColor: "rgba(0,115,187,0.2)",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  },
  "& .MuiChip-deleteIcon": {
    color: "#0073bb",
    transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
    "&:hover": {
      color: "#005d96",
    },
  },
}));

// Enhanced AWS-style tooltip
const AwsTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .MuiTooltip-tooltip`]: {
    backgroundColor: "#232f3e",
    color: "#ffffff",
    fontSize: "0.75rem",
    padding: theme.spacing(1, 1.5),
    borderRadius: "4px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    maxWidth: 220,
  },
  [`& .MuiTooltip-arrow`]: {
    color: "#232f3e",
  },
}));

// Enhanced AWS-style avatar with hover effects
const AwsAvatar = styled(Avatar)(({ theme, bgcolor, color }) => ({
  backgroundColor: bgcolor || "rgba(0,115,187,0.1)",
  color: color || "#0073bb",
  transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  "&:hover": {
    transform: "scale(1.05)",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
}));

// Enhanced AWS-style chip with hover effects
const AwsChip = styled(Chip)(({ theme, color }) => ({
  borderRadius: "4px",
  height: 24,
  fontSize: "0.75rem",
  fontWeight: 500,
  backgroundColor: `${color}15`,
  color: color,
  transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  "&:hover": {
    backgroundColor: `${color}25`,
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  },
}));

// Enhanced AWS-style menu with animations
const AwsMenu = styled(Menu)(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
    border: "1px solid #eaeded",
    overflow: "hidden",
  },
  "& .MuiList-root": {
    padding: theme.spacing(1, 0),
  },
  "& .MuiMenuItem-root": {
    fontSize: "0.875rem",
    padding: theme.spacing(1, 2),
    transition: "background-color 0.2s ease",
    "&:hover": {
      backgroundColor: "rgba(0,115,187,0.05)",
    },
  },
}));

// Enhanced AWS-style view toggle button
const AwsViewToggleButton = styled(Button)(({ theme, isactive }) => ({
  minWidth: "auto",
  padding: theme.spacing(0.5),
  borderRadius: "4px",
  backgroundColor: isactive === "true" ? "rgba(0,115,187,0.1)" : "transparent",
  color: isactive === "true" ? "#0073bb" : "#545b64",
  transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
  "&:hover": {
    backgroundColor: "rgba(0,115,187,0.1)",
    transform: "translateY(-1px)",
  },
  "&:active": {
    backgroundColor: "rgba(0,115,187,0.15)",
    transform: "translateY(0)",
  },
}));

// Enhanced AWS-style pagination
const AwsTablePagination = styled(TablePagination)(({ theme }) => ({
  "& .MuiTablePagination-toolbar": {
    padding: theme.spacing(1, 2),
  },
  "& .MuiTablePagination-selectRoot": {
    marginRight: theme.spacing(2),
  },
  "& .MuiTablePagination-select": {
    paddingRight: theme.spacing(3),
  },
  "& .MuiTablePagination-selectIcon": {
    color: "#545b64",
  },
  "& .MuiTablePagination-actions": {
    "& .MuiIconButton-root": {
      padding: theme.spacing(0.5),
      color: "#545b64",
      transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
      "&:hover": {
        backgroundColor: "rgba(0,115,187,0.1)",
        color: "#0073bb",
        transform: "translateY(-1px)",
      },
      "&:active": {
        transform: "translateY(0)",
      },
      "&.Mui-disabled": {
        color: "rgba(0,0,0,0.26)",
      },
    },
  },
}));

// RobotsScreen component with enhanced AWS-style interactions
const RobotsScreen = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));

  // Refs for animations
  const refreshButtonRef = useRef(null);
  const searchInputRef = useRef(null);

  // State
  const [isLoading, setIsLoading] = useState(false);
  const [robots, setRobots] = useState([]);
  const [filteredRobots, setFilteredRobots] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [hoveredCardId, setHoveredCardId] = useState(null);
  const [selectedRobots, setSelectedRobots] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortBy, setSortBy] = useState("name");
  const [sortDirection, setSortDirection] = useState("asc");

  // Filter state
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  const [statusFilterAnchorEl, setStatusFilterAnchorEl] = useState(null);
  const [locationFilterAnchorEl, setLocationFilterAnchorEl] = useState(null);
  const [modelFilterAnchorEl, setModelFilterAnchorEl] = useState(null);
  const [activeFilters, setActiveFilters] = useState({
    status: [],
    location: [],
    model: [],
  });

  // Actions menu state
  const [actionsAnchorEl, setActionsAnchorEl] = useState(null);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);

  // Advanced search state
  const [showAdvancedSearch, setShowAdvancedSearch] = useState(false);
  const [advancedSearchAnchorEl, setAdvancedSearchAnchorEl] = useState(null);
  const [advancedSearchParams, setAdvancedSearchParams] = useState({
    deploymentDateFrom: "",
    deploymentDateTo: "",
    batteryLevelMin: "",
    healthScoreMin: "",
    hasWarnings: false,
  });

  // Mock data for robots with enhanced details
  useEffect(() => {
    // Simulate loading data
    setIsLoading(true);
    setTimeout(() => {
      const mockRobots = [
        {
          id: "RBT-001",
          name: "HyperClean X12",
          model: "Cleaning Robot",
          status: "Operational",
          location: "Terminal 1, JFK Airport",
          batteryLevel: 87,
          lastMaintenance: "2025-03-15",
          nextMaintenance: "2025-06-15",
          healthScore: 92,
          deploymentDate: "2024-11-10",
          image: "/assets/robot1.jpg",
          tags: ["Airport", "High Traffic", "Premium"],
        },
        {
          id: "RBT-002",
          name: "SaniBot T8",
          model: "Sanitization Robot",
          status: "Warning",
          location: "Grand Central Station",
          batteryLevel: 68,
          lastMaintenance: "2025-02-20",
          nextMaintenance: "2025-05-20",
          healthScore: 78,
          deploymentDate: "2024-10-05",
          image: "/assets/robot2.jpg",
          tags: ["Station", "Public Transit", "Standard"],
        },
        {
          id: "RBT-003",
          name: "HyperClean X15",
          model: "Cleaning Robot",
          status: "Critical",
          location: "LaGuardia Airport",
          batteryLevel: 35,
          lastMaintenance: "2025-01-10",
          nextMaintenance: "2025-04-10",
          healthScore: 45,
          deploymentDate: "2024-09-15",
          image: "/assets/robot3.jpg",
          tags: ["Airport", "High Traffic", "Premium"],
        },
        {
          id: "RBT-004",
          name: "SaniBot T6",
          model: "Sanitization Robot",
          status: "Operational",
          location: "Penn Station",
          batteryLevel: 92,
          lastMaintenance: "2025-03-05",
          nextMaintenance: "2025-06-05",
          healthScore: 95,
          deploymentDate: "2024-12-01",
          image: "/assets/robot4.jpg",
          tags: ["Station", "Public Transit", "Standard"],
        },
        {
          id: "RBT-005",
          name: "HyperClean X10",
          model: "Cleaning Robot",
          status: "Operational",
          location: "Skyline Tower",
          batteryLevel: 78,
          lastMaintenance: "2025-03-01",
          nextMaintenance: "2025-06-01",
          healthScore: 88,
          deploymentDate: "2024-11-20",
          image: "/assets/robot5.jpg",
          tags: ["Commercial", "Office", "Standard"],
        },
        {
          id: "RBT-006",
          name: "SaniBot T9",
          model: "Sanitization Robot",
          status: "Warning",
          location: "Empire State Building",
          batteryLevel: 55,
          lastMaintenance: "2025-02-15",
          nextMaintenance: "2025-05-15",
          healthScore: 72,
          deploymentDate: "2024-10-15",
          image: "/assets/robot6.jpg",
          tags: ["Commercial", "Tourist", "Premium"],
        },
        {
          id: "RBT-007",
          name: "HyperClean X14",
          model: "Cleaning Robot",
          status: "Operational",
          location: "Newark Airport",
          batteryLevel: 82,
          lastMaintenance: "2025-03-10",
          nextMaintenance: "2025-06-10",
          healthScore: 90,
          deploymentDate: "2024-12-05",
          image: "/assets/robot7.jpg",
          tags: ["Airport", "High Traffic", "Premium"],
        },
        {
          id: "RBT-008",
          name: "SaniBot T7",
          model: "Sanitization Robot",
          status: "Operational",
          location: "World Trade Center",
          batteryLevel: 75,
          lastMaintenance: "2025-02-25",
          nextMaintenance: "2025-05-25",
          healthScore: 85,
          deploymentDate: "2024-11-15",
          image: "/assets/robot8.jpg",
          tags: ["Commercial", "Tourist", "Premium"],
        },
        {
          id: "RBT-009",
          name: "HyperClean X11",
          model: "Cleaning Robot",
          status: "Warning",
          location: "Times Square Station",
          batteryLevel: 62,
          lastMaintenance: "2025-02-10",
          nextMaintenance: "2025-05-10",
          healthScore: 76,
          deploymentDate: "2024-10-20",
          image: "/assets/robot9.jpg",
          tags: ["Station", "Public Transit", "High Traffic"],
        },
        {
          id: "RBT-010",
          name: "SaniBot T10",
          model: "Sanitization Robot",
          status: "Critical",
          location: "Hudson Yards",
          batteryLevel: 28,
          lastMaintenance: "2025-01-20",
          nextMaintenance: "2025-04-20",
          healthScore: 42,
          deploymentDate: "2024-09-25",
          image: "/assets/robot10.jpg",
          tags: ["Commercial", "Retail", "Premium"],
        },
      ];

      setRobots(mockRobots);
      setFilteredRobots(mockRobots);
      setIsLoading(false);
    }, 1000);
  }, []);

  // Handle search with debounce
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchQuery) {
        const filtered = robots.filter(
          (robot) =>
            robot.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            robot.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            robot.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
            robot.model.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setFilteredRobots(filtered);
      } else {
        applyFilters(robots, activeFilters);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, robots]);

  // Apply filters
  const applyFilters = useCallback(
    (robotsToFilter, filters) => {
      let result = [...robotsToFilter];

      // Apply status filter
      if (filters.status.length > 0) {
        result = result.filter((robot) =>
          filters.status.includes(robot.status)
        );
      }

      // Apply location filter
      if (filters.location.length > 0) {
        result = result.filter((robot) => {
          return filters.location.some((location) =>
            robot.location.includes(location)
          );
        });
      }

      // Apply model filter
      if (filters.model.length > 0) {
        result = result.filter((robot) => filters.model.includes(robot.model));
      }

      // Apply search query
      if (searchQuery) {
        result = result.filter(
          (robot) =>
            robot.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            robot.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            robot.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
            robot.model.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      // Apply advanced search params
      if (advancedSearchParams.deploymentDateFrom) {
        result = result.filter(
          (robot) =>
            new Date(robot.deploymentDate) >=
            new Date(advancedSearchParams.deploymentDateFrom)
        );
      }

      if (advancedSearchParams.deploymentDateTo) {
        result = result.filter(
          (robot) =>
            new Date(robot.deploymentDate) <=
            new Date(advancedSearchParams.deploymentDateTo)
        );
      }

      if (advancedSearchParams.batteryLevelMin) {
        result = result.filter(
          (robot) =>
            robot.batteryLevel >= parseInt(advancedSearchParams.batteryLevelMin)
        );
      }

      if (advancedSearchParams.healthScoreMin) {
        result = result.filter(
          (robot) =>
            robot.healthScore >= parseInt(advancedSearchParams.healthScoreMin)
        );
      }

      if (advancedSearchParams.hasWarnings) {
        result = result.filter(
          (robot) => robot.status === "Warning" || robot.status === "Critical"
        );
      }

      setFilteredRobots(result);
    },
    [searchQuery, advancedSearchParams]
  );

  // Apply sorting
  const applySorting = useCallback(
    (robotsToSort) => {
      return [...robotsToSort].sort((a, b) => {
        let comparison = 0;

        switch (sortBy) {
          case "name":
            comparison = a.name.localeCompare(b.name);
            break;
          case "status":
            comparison = a.status.localeCompare(b.status);
            break;
          case "location":
            comparison = a.location.localeCompare(b.location);
            break;
          case "batteryLevel":
            comparison = a.batteryLevel - b.batteryLevel;
            break;
          case "healthScore":
            comparison = a.healthScore - b.healthScore;
            break;
          case "deploymentDate":
            comparison =
              new Date(a.deploymentDate) - new Date(b.deploymentDate);
            break;
          default:
            comparison = a.name.localeCompare(b.name);
        }

        return sortDirection === "asc" ? comparison : -comparison;
      });
    },
    [sortBy, sortDirection]
  );

  // Get sorted and paginated robots
  const displayedRobots = useMemo(() => {
    const sorted = applySorting(filteredRobots);
    return viewMode === "list"
      ? sorted.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
      : sorted;
  }, [filteredRobots, applySorting, page, rowsPerPage, viewMode]);

  // Handle refresh with rotation animation
  const handleRefresh = () => {
    setIsLoading(true);

    // Animate the refresh icon
    if (refreshButtonRef.current) {
      refreshButtonRef.current.style.transform = "rotate(360deg)";
    }

    setTimeout(() => {
      // Reset filters and search
      setSearchQuery("");
      setActiveFilters({
        status: [],
        location: [],
        model: [],
      });
      setAdvancedSearchParams({
        deploymentDateFrom: "",
        deploymentDateTo: "",
        batteryLevelMin: "",
        healthScoreMin: "",
        hasWarnings: false,
      });
      setFilteredRobots(robots);
      setIsLoading(false);

      // Reset the refresh icon animation
      if (refreshButtonRef.current) {
        refreshButtonRef.current.style.transform = "rotate(0deg)";
      }
    }, 1000);
  };

  // Handle search
  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleSearchClear = () => {
    setSearchQuery("");
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  // Handle view mode toggle
  const handleViewModeChange = (mode) => {
    setViewMode(mode);
  };

  // Handle card hover
  const handleCardHover = (robotId) => {
    setHoveredCardId(robotId);
  };

  const handleCardLeave = () => {
    setHoveredCardId(null);
  };

  // Handle robot selection
  const handleSelectRobot = (event, robotId) => {
    event.stopPropagation();

    setSelectedRobots((prev) => {
      if (prev.includes(robotId)) {
        return prev.filter((id) => id !== robotId);
      } else {
        return [...prev, robotId];
      }
    });
  };

  const handleSelectAllRobots = (event) => {
    if (event.target.checked) {
      setSelectedRobots(filteredRobots.map((robot) => robot.id));
    } else {
      setSelectedRobots([]);
    }
  };

  // Handle pagination
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Handle sorting
  const handleSortChange = (column) => {
    if (sortBy === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortDirection("asc");
    }
  };

  // Handle filter menu
  const handleFilterClick = (event) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const handleFilterClose = () => {
    setFilterAnchorEl(null);
  };

  // Handle status filter
  const handleStatusFilterClick = (event) => {
    setStatusFilterAnchorEl(event.currentTarget);
    event.stopPropagation();
  };

  const handleStatusFilterClose = () => {
    setStatusFilterAnchorEl(null);
  };

  const handleStatusFilterChange = (status) => {
    setActiveFilters((prev) => {
      const newStatusFilters = prev.status.includes(status)
        ? prev.status.filter((s) => s !== status)
        : [...prev.status, status];

      const newFilters = {
        ...prev,
        status: newStatusFilters,
      };

      applyFilters(robots, newFilters);
      return newFilters;
    });
  };

  // Handle location filter
  const handleLocationFilterClick = (event) => {
    setLocationFilterAnchorEl(event.currentTarget);
    event.stopPropagation();
  };

  const handleLocationFilterClose = () => {
    setLocationFilterAnchorEl(null);
  };

  const handleLocationFilterChange = (location) => {
    setActiveFilters((prev) => {
      const newLocationFilters = prev.location.includes(location)
        ? prev.location.filter((l) => l !== location)
        : [...prev.location, location];

      const newFilters = {
        ...prev,
        location: newLocationFilters,
      };

      applyFilters(robots, newFilters);
      return newFilters;
    });
  };

  // Handle model filter
  const handleModelFilterClick = (event) => {
    setModelFilterAnchorEl(event.currentTarget);
    event.stopPropagation();
  };

  const handleModelFilterClose = () => {
    setModelFilterAnchorEl(null);
  };

  const handleModelFilterChange = (model) => {
    setActiveFilters((prev) => {
      const newModelFilters = prev.model.includes(model)
        ? prev.model.filter((m) => m !== model)
        : [...prev.model, model];

      const newFilters = {
        ...prev,
        model: newModelFilters,
      };

      applyFilters(robots, newFilters);
      return newFilters;
    });
  };

  // Handle filter removal
  const handleRemoveFilter = (type, value) => {
    setActiveFilters((prev) => {
      const newFilters = {
        ...prev,
        [type]: prev[type].filter((item) => item !== value),
      };

      applyFilters(robots, newFilters);
      return newFilters;
    });
  };

  const handleClearAllFilters = () => {
    setActiveFilters({
      status: [],
      location: [],
      model: [],
    });
    setAdvancedSearchParams({
      deploymentDateFrom: "",
      deploymentDateTo: "",
      batteryLevelMin: "",
      healthScoreMin: "",
      hasWarnings: false,
    });
    setSearchQuery("");
    setFilteredRobots(robots);
  };

  // Handle advanced search
  const handleAdvancedSearchClick = (event) => {
    setAdvancedSearchAnchorEl(event.currentTarget);
    setShowAdvancedSearch(true);
  };

  const handleAdvancedSearchClose = () => {
    setAdvancedSearchAnchorEl(null);
    setShowAdvancedSearch(false);
  };

  const handleAdvancedSearchChange = (param, value) => {
    setAdvancedSearchParams((prev) => ({
      ...prev,
      [param]: value,
    }));
  };

  const handleApplyAdvancedSearch = () => {
    applyFilters(robots, activeFilters);
    setAdvancedSearchAnchorEl(null);
    setShowAdvancedSearch(false);
  };

  const handleResetAdvancedSearch = () => {
    setAdvancedSearchParams({
      deploymentDateFrom: "",
      deploymentDateTo: "",
      batteryLevelMin: "",
      healthScoreMin: "",
      hasWarnings: false,
    });
  };

  // Handle actions menu
  const handleActionsClick = (event) => {
    setActionsAnchorEl(event.currentTarget);
  };

  const handleActionsClose = () => {
    setActionsAnchorEl(null);
  };

  // Handle robot actions
  const handleViewRobot = (robotId) => {
    navigate(`/robots/${robotId}`);
  };

  const handleEditRobot = (event, robotId) => {
    event.stopPropagation();
    navigate(`/robots/${robotId}/edit`);
  };

  const handleDeleteClick = () => {
    setShowConfirmDelete(true);
    setActionsAnchorEl(null);
  };

  const handleConfirmDelete = () => {
    // Show deletion animation
    setIsLoading(true);
    setTimeout(() => {
      setRobots((prev) =>
        prev.filter((robot) => !selectedRobots.includes(robot.id))
      );
      setFilteredRobots((prev) =>
        prev.filter((robot) => !selectedRobots.includes(robot.id))
      );
      setSelectedRobots([]);
      setShowConfirmDelete(false);
      setIsLoading(false);
    }, 500);
  };

  const handleCancelDelete = () => {
    setShowConfirmDelete(false);
  };

  // Handle add new robot
  const handleAddRobot = () => {
    navigate("/robots/new");
  };

  // Get status color
  const getStatusColor = (status) => {
    switch (status) {
      case "Operational":
        return "#1d8102"; // AWS green
      case "Warning":
        return "#ff9900"; // AWS orange
      case "Critical":
        return "#d13212"; // AWS red
      default:
        return "#545b64"; // AWS grey
    }
  };

  // Get status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case "Operational":
        return <CheckIcon />;
      case "Warning":
        return <WarningIcon />;
      case "Critical":
        return <ErrorIcon />;
      default:
        return <RobotIcon />;
    }
  };

  // Get battery icon based on level
  const getBatteryIcon = (level) => {
    if (level < 20) {
      return <BatteryAlertIcon sx={{ color: "#d13212" }} />;
    } else if (level < 50) {
      return <BatteryIcon sx={{ color: "#ff9900" }} />;
    } else {
      return <BatteryFullIcon sx={{ color: "#1d8102" }} />;
    }
  };

  // Get unique filter options
  const statusOptions = useMemo(
    () => [...new Set(robots.map((robot) => robot.status))],
    [robots]
  );

  const locationOptions = useMemo(() => {
    const locations = robots.map((robot) => {
      const parts = robot.location.split(",");
      return parts[0].trim();
    });
    return [...new Set(locations)];
  }, [robots]);

  const modelOptions = useMemo(
    () => [...new Set(robots.map((robot) => robot.model))],
    [robots]
  );

  // Count active filters
  const activeFilterCount = useMemo(() => {
    return (
      activeFilters.status.length +
      activeFilters.location.length +
      activeFilters.model.length +
      (advancedSearchParams.deploymentDateFrom ? 1 : 0) +
      (advancedSearchParams.deploymentDateTo ? 1 : 0) +
      (advancedSearchParams.batteryLevelMin ? 1 : 0) +
      (advancedSearchParams.healthScoreMin ? 1 : 0) +
      (advancedSearchParams.hasWarnings ? 1 : 0)
    );
  }, [activeFilters, advancedSearchParams]);

  // Loading state with AWS-style animation
  if (isLoading) {
    return (
      <AwsPageContainer>
        <AwsPageHeader>
          <AwsPageTitle>Robots</AwsPageTitle>
          <AwsPageDescription>
            Manage your robot fleet, view status, and monitor performance.
          </AwsPageDescription>
        </AwsPageHeader>
        <Box mb={3} width="100%">
          <Box
            sx={{
              height: 4,
              width: "100%",
              backgroundColor: "#eaeded",
              borderRadius: 2,
              overflow: "hidden",
              position: "relative",
            }}
          >
            <Box
              sx={{
                height: "100%",
                width: "30%",
                backgroundColor: "#0073bb",
                borderRadius: 2,
                position: "absolute",
                animation: "aws-progress-bar 1.5s infinite ease-in-out",
                "@keyframes aws-progress-bar": {
                  "0%": {
                    left: "-30%",
                  },
                  "100%": {
                    left: "100%",
                  },
                },
              }}
            />
          </Box>
        </Box>
        <Fade in={true} timeout={500}>
          <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            py={6}
          >
            <AwsAvatar sx={{ width: 60, height: 60, mb: 2 }}>
              <RobotIcon sx={{ fontSize: 32 }} />
            </AwsAvatar>
            <Typography variant="h6" color="#232f3e" gutterBottom>
              Loading robots...
            </Typography>
            <Typography variant="body2" color="#545b64" align="center">
              This may take a few moments
            </Typography>
          </Box>
        </Fade>
      </AwsPageContainer>
    );
  }

  return (
    <AwsPageContainer>
      {/* Page Header */}
      <AwsPageHeader>
        <AwsPageTitle>Robots</AwsPageTitle>
        <AwsPageDescription>
          Manage your robot fleet, view status, and monitor performance.
        </AwsPageDescription>
      </AwsPageHeader>

      {/* Action Bar */}
      <Box
        display="flex"
        flexDirection={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "stretch", sm: "center" }}
        mb={3}
        gap={2}
      >
        <Box
          display="flex"
          flexDirection={{ xs: "column", sm: "row" }}
          alignItems={{ xs: "stretch", sm: "center" }}
          gap={1}
          width={{ xs: "100%", sm: "auto" }}
        >
          {/* Search Field */}
          <AwsSearchField
            placeholder="Search robots..."
            value={searchQuery}
            onChange={handleSearchChange}
            inputRef={searchInputRef}
            fullWidth
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
              endAdornment: searchQuery && (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    onClick={handleSearchClear}
                    sx={{
                      animation: "aws-fade-in 0.2s ease-in-out",
                      "@keyframes aws-fade-in": {
                        "0%": {
                          opacity: 0,
                        },
                        "100%": {
                          opacity: 1,
                        },
                      },
                    }}
                  >
                    <ClearIcon fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              minWidth: { sm: 240 },
              maxWidth: { sm: 300 },
            }}
          />

          {/* Filter Button */}
          <AwsFilterButton
            variant="outlined"
            startIcon={<FilterListIcon />}
            endIcon={
              activeFilterCount > 0 ? (
                <Chip
                  size="small"
                  label={activeFilterCount}
                  sx={{
                    height: 20,
                    fontSize: "0.75rem",
                    backgroundColor: "#0073bb",
                    color: "white",
                  }}
                />
              ) : (
                <KeyboardArrowDownIcon />
              )
            }
            onClick={handleFilterClick}
            isactive={activeFilterCount > 0 ? "true" : "false"}
          >
            Filter
          </AwsFilterButton>

          {/* Advanced Search Button */}
          <AwsTooltip title="Advanced Search" arrow placement="top">
            <IconButton
              onClick={handleAdvancedSearchClick}
              sx={{
                color: Object.values(advancedSearchParams).some((v) => v)
                  ? "#0073bb"
                  : "#545b64",
                backgroundColor: Object.values(advancedSearchParams).some(
                  (v) => v
                )
                  ? "rgba(0,115,187,0.1)"
                  : "rgba(0,0,0,0.05)",
                transition: "all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
                "&:hover": {
                  backgroundColor: "rgba(0,115,187,0.1)",
                  transform: "translateY(-1px)",
                },
                "&:active": {
                  backgroundColor: "rgba(0,115,187,0.15)",
                  transform: "translateY(0)",
                },
              }}
            >
              <TuneIcon fontSize="small" />
            </IconButton>
          </AwsTooltip>

          {/* Refresh Button */}
          <AwsTooltip title="Refresh" arrow placement="top">
            <AwsRefreshButton onClick={handleRefresh} size="small">
              <RefreshIcon ref={refreshButtonRef} />
            </AwsRefreshButton>
          </AwsTooltip>
        </Box>

        <Box
          display="flex"
          alignItems="center"
          gap={1}
          justifyContent={{ xs: "space-between", sm: "flex-end" }}
        >
          {/* View Mode Toggle */}
          <Box
            display="flex"
            bgcolor="rgba(0,0,0,0.05)"
            borderRadius={1}
            p={0.5}
          >
            <AwsViewToggleButton
              onClick={() => handleViewModeChange("grid")}
              isactive={viewMode === "grid" ? "true" : "false"}
            >
              <ViewModuleIcon fontSize="small" />
            </AwsViewToggleButton>
            <AwsViewToggleButton
              onClick={() => handleViewModeChange("list")}
              isactive={viewMode === "list" ? "true" : "false"}
            >
              <ViewListIcon fontSize="small" />
            </AwsViewToggleButton>
          </Box>

          {/* Bulk Actions Button (visible when robots are selected) */}
          {selectedRobots.length > 0 && (
            <AwsButton
              variant="outlined"
              startIcon={<MoreVertIcon />}
              onClick={handleActionsClick}
              sx={{
                animation: "aws-slide-in 0.3s ease-in-out",
                "@keyframes aws-slide-in": {
                  "0%": {
                    opacity: 0,
                    transform: "translateX(20px)",
                  },
                  "100%": {
                    opacity: 1,
                    transform: "translateX(0)",
                  },
                },
              }}
            >
              Actions ({selectedRobots.length})
            </AwsButton>
          )}

          {/* Add Robot Button */}
          <AwsButton
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAddRobot}
          >
            Add Robot
          </AwsButton>
        </Box>
      </Box>

      {/* Active Filters */}
      {activeFilterCount > 0 && (
        <Fade in={activeFilterCount > 0} timeout={300}>
          <Box
            mb={3}
            p={2}
            bgcolor="rgba(0,0,0,0.02)"
            borderRadius={1}
            border="1px solid #eaeded"
          >
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              mb={1}
            >
              <Typography variant="body2" fontWeight={500} color="#232f3e">
                Active Filters
              </Typography>
              <AwsButton
                variant="text"
                size="small"
                onClick={handleClearAllFilters}
                sx={{ fontSize: "0.75rem" }}
              >
                Clear All
              </AwsButton>
            </Box>
            <Box display="flex" flexWrap="wrap" gap={0.5}>
              {activeFilters.status.map((status) => (
                <AwsFilterChip
                  key={`status-${status}`}
                  label={`Status: ${status}`}
                  onDelete={() => handleRemoveFilter("status", status)}
                  deleteIcon={<CloseIcon fontSize="small" />}
                />
              ))}
              {activeFilters.location.map((location) => (
                <AwsFilterChip
                  key={`location-${location}`}
                  label={`Location: ${location}`}
                  onDelete={() => handleRemoveFilter("location", location)}
                  deleteIcon={<CloseIcon fontSize="small" />}
                />
              ))}
              {activeFilters.model.map((model) => (
                <AwsFilterChip
                  key={`model-${model}`}
                  label={`Model: ${model}`}
                  onDelete={() => handleRemoveFilter("model", model)}
                  deleteIcon={<CloseIcon fontSize="small" />}
                />
              ))}
              {advancedSearchParams.deploymentDateFrom && (
                <AwsFilterChip
                  label={`Deployed After: ${advancedSearchParams.deploymentDateFrom}`}
                  onDelete={() =>
                    handleAdvancedSearchChange("deploymentDateFrom", "")
                  }
                  deleteIcon={<CloseIcon fontSize="small" />}
                />
              )}
              {advancedSearchParams.deploymentDateTo && (
                <AwsFilterChip
                  label={`Deployed Before: ${advancedSearchParams.deploymentDateTo}`}
                  onDelete={() =>
                    handleAdvancedSearchChange("deploymentDateTo", "")
                  }
                  deleteIcon={<CloseIcon fontSize="small" />}
                />
              )}
              {advancedSearchParams.batteryLevelMin && (
                <AwsFilterChip
                  label={`Battery ≥ ${advancedSearchParams.batteryLevelMin}%`}
                  onDelete={() =>
                    handleAdvancedSearchChange("batteryLevelMin", "")
                  }
                  deleteIcon={<CloseIcon fontSize="small" />}
                />
              )}
              {advancedSearchParams.healthScoreMin && (
                <AwsFilterChip
                  label={`Health Score ≥ ${advancedSearchParams.healthScoreMin}%`}
                  onDelete={() =>
                    handleAdvancedSearchChange("healthScoreMin", "")
                  }
                  deleteIcon={<CloseIcon fontSize="small" />}
                />
              )}
              {advancedSearchParams.hasWarnings && (
                <AwsFilterChip
                  label="Has Warnings"
                  onDelete={() =>
                    handleAdvancedSearchChange("hasWarnings", false)
                  }
                  deleteIcon={<CloseIcon fontSize="small" />}
                />
              )}
            </Box>
          </Box>
        </Fade>
      )}

      {/* Filter Menu */}
      <Popper
        open={Boolean(filterAnchorEl)}
        anchorEl={filterAnchorEl}
        placement="bottom-start"
        transition
        disablePortal
        modifiers={[
          {
            name: "offset",
            options: {
              offset: [0, 8],
            },
          },
        ]}
        sx={{ zIndex: 1300 }}
      >
        {({ TransitionProps }) => (
          <Fade {...TransitionProps} timeout={200}>
            <ClickAwayListener onClickAway={handleFilterClose}>
              <AwsFilterDropdown>
                <Typography
                  variant="subtitle2"
                  fontWeight={600}
                  color="#232f3e"
                  gutterBottom
                >
                  Filter Robots
                </Typography>

                {/* Status Filter */}
                <Box mb={2}>
                  <AwsFilterButton
                    fullWidth
                    variant="outlined"
                    endIcon={<KeyboardArrowDownIcon />}
                    onClick={handleStatusFilterClick}
                    isactive={
                      activeFilters.status.length > 0 ? "true" : "false"
                    }
                    sx={{ justifyContent: "space-between" }}
                  >
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      width="100%"
                    >
                      <Typography variant="body2">Status</Typography>
                      {activeFilters.status.length > 0 && (
                        <Chip
                          size="small"
                          label={activeFilters.status.length}
                          sx={{
                            height: 20,
                            fontSize: "0.75rem",
                            backgroundColor: "#0073bb",
                            color: "white",
                          }}
                        />
                      )}
                    </Box>
                  </AwsFilterButton>
                  <Popper
                    open={Boolean(statusFilterAnchorEl)}
                    anchorEl={statusFilterAnchorEl}
                    placement="right-start"
                    transition
                    disablePortal
                    modifiers={[
                      {
                        name: "offset",
                        options: {
                          offset: [8, 0],
                        },
                      },
                    ]}
                    sx={{ zIndex: 1301 }}
                  >
                    {({ TransitionProps }) => (
                      <Fade {...TransitionProps} timeout={200}>
                        <ClickAwayListener
                          onClickAway={handleStatusFilterClose}
                        >
                          <Paper
                            elevation={3}
                            sx={{
                              p: 1.5,
                              borderRadius: "8px",
                              minWidth: 180,
                            }}
                          >
                            {statusOptions.map((status) => (
                              <FormControlLabel
                                key={status}
                                control={
                                  <Checkbox
                                    checked={activeFilters.status.includes(
                                      status
                                    )}
                                    onChange={() =>
                                      handleStatusFilterChange(status)
                                    }
                                    size="small"
                                    sx={{
                                      color: "#0073bb",
                                      "&.Mui-checked": {
                                        color: "#0073bb",
                                      },
                                    }}
                                  />
                                }
                                label={
                                  <Box display="flex" alignItems="center">
                                    <Box
                                      component="span"
                                      sx={{
                                        display: "inline-block",
                                        width: 10,
                                        height: 10,
                                        borderRadius: "50%",
                                        backgroundColor: getStatusColor(status),
                                        mr: 1,
                                      }}
                                    />
                                    <Typography variant="body2">
                                      {status}
                                    </Typography>
                                  </Box>
                                }
                              />
                            ))}
                          </Paper>
                        </ClickAwayListener>
                      </Fade>
                    )}
                  </Popper>
                </Box>

                {/* Location Filter */}
                <Box mb={2}>
                  <AwsFilterButton
                    fullWidth
                    variant="outlined"
                    endIcon={<KeyboardArrowDownIcon />}
                    onClick={handleLocationFilterClick}
                    isactive={
                      activeFilters.location.length > 0 ? "true" : "false"
                    }
                    sx={{ justifyContent: "space-between" }}
                  >
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      width="100%"
                    >
                      <Typography variant="body2">Location</Typography>
                      {activeFilters.location.length > 0 && (
                        <Chip
                          size="small"
                          label={activeFilters.location.length}
                          sx={{
                            height: 20,
                            fontSize: "0.75rem",
                            backgroundColor: "#0073bb",
                            color: "white",
                          }}
                        />
                      )}
                    </Box>
                  </AwsFilterButton>
                  <Popper
                    open={Boolean(locationFilterAnchorEl)}
                    anchorEl={locationFilterAnchorEl}
                    placement="right-start"
                    transition
                    disablePortal
                    modifiers={[
                      {
                        name: "offset",
                        options: {
                          offset: [8, 0],
                        },
                      },
                    ]}
                    sx={{ zIndex: 1301 }}
                  >
                    {({ TransitionProps }) => (
                      <Fade {...TransitionProps} timeout={200}>
                        <ClickAwayListener
                          onClickAway={handleLocationFilterClose}
                        >
                          <Paper
                            elevation={3}
                            sx={{
                              p: 1.5,
                              borderRadius: "8px",
                              minWidth: 180,
                              maxHeight: 300,
                              overflowY: "auto",
                            }}
                          >
                            {locationOptions.map((location) => (
                              <FormControlLabel
                                key={location}
                                control={
                                  <Checkbox
                                    checked={activeFilters.location.includes(
                                      location
                                    )}
                                    onChange={() =>
                                      handleLocationFilterChange(location)
                                    }
                                    size="small"
                                    sx={{
                                      color: "#0073bb",
                                      "&.Mui-checked": {
                                        color: "#0073bb",
                                      },
                                    }}
                                  />
                                }
                                label={
                                  <Typography variant="body2">
                                    {location}
                                  </Typography>
                                }
                              />
                            ))}
                          </Paper>
                        </ClickAwayListener>
                      </Fade>
                    )}
                  </Popper>
                </Box>

                {/* Model Filter */}
                <Box mb={2}>
                  <AwsFilterButton
                    fullWidth
                    variant="outlined"
                    endIcon={<KeyboardArrowDownIcon />}
                    onClick={handleModelFilterClick}
                    isactive={activeFilters.model.length > 0 ? "true" : "false"}
                    sx={{ justifyContent: "space-between" }}
                  >
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      width="100%"
                    >
                      <Typography variant="body2">Model</Typography>
                      {activeFilters.model.length > 0 && (
                        <Chip
                          size="small"
                          label={activeFilters.model.length}
                          sx={{
                            height: 20,
                            fontSize: "0.75rem",
                            backgroundColor: "#0073bb",
                            color: "white",
                          }}
                        />
                      )}
                    </Box>
                  </AwsFilterButton>
                  <Popper
                    open={Boolean(modelFilterAnchorEl)}
                    anchorEl={modelFilterAnchorEl}
                    placement="right-start"
                    transition
                    disablePortal
                    modifiers={[
                      {
                        name: "offset",
                        options: {
                          offset: [8, 0],
                        },
                      },
                    ]}
                    sx={{ zIndex: 1301 }}
                  >
                    {({ TransitionProps }) => (
                      <Fade {...TransitionProps} timeout={200}>
                        <ClickAwayListener onClickAway={handleModelFilterClose}>
                          <Paper
                            elevation={3}
                            sx={{
                              p: 1.5,
                              borderRadius: "8px",
                              minWidth: 180,
                            }}
                          >
                            {modelOptions.map((model) => (
                              <FormControlLabel
                                key={model}
                                control={
                                  <Checkbox
                                    checked={activeFilters.model.includes(
                                      model
                                    )}
                                    onChange={() =>
                                      handleModelFilterChange(model)
                                    }
                                    size="small"
                                    sx={{
                                      color: "#0073bb",
                                      "&.Mui-checked": {
                                        color: "#0073bb",
                                      },
                                    }}
                                  />
                                }
                                label={
                                  <Typography variant="body2">
                                    {model}
                                  </Typography>
                                }
                              />
                            ))}
                          </Paper>
                        </ClickAwayListener>
                      </Fade>
                    )}
                  </Popper>
                </Box>

                <Box display="flex" justifyContent="flex-end" mt={2}>
                  <AwsButton
                    variant="text"
                    size="small"
                    onClick={handleClearAllFilters}
                  >
                    Clear All
                  </AwsButton>
                  <AwsButton
                    variant="contained"
                    size="small"
                    onClick={handleFilterClose}
                    sx={{ ml: 1 }}
                  >
                    Apply
                  </AwsButton>
                </Box>
              </AwsFilterDropdown>
            </ClickAwayListener>
          </Fade>
        )}
      </Popper>

      {/* Advanced Search Popper */}
      <Popper
        open={showAdvancedSearch}
        anchorEl={advancedSearchAnchorEl}
        placement="bottom-end"
        transition
        disablePortal
        modifiers={[
          {
            name: "offset",
            options: {
              offset: [0, 8],
            },
          },
        ]}
        sx={{ zIndex: 1300 }}
      >
        {({ TransitionProps }) => (
          <Fade {...TransitionProps} timeout={200}>
            <ClickAwayListener onClickAway={handleAdvancedSearchClose}>
              <AwsFilterDropdown>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={2}
                >
                  <Typography
                    variant="subtitle2"
                    fontWeight={600}
                    color="#232f3e"
                  >
                    Advanced Search
                  </Typography>
                  <IconButton size="small" onClick={handleAdvancedSearchClose}>
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </Box>

                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Deployed After"
                      type="date"
                      value={advancedSearchParams.deploymentDateFrom}
                      onChange={(e) =>
                        handleAdvancedSearchChange(
                          "deploymentDateFrom",
                          e.target.value
                        )
                      }
                      InputLabelProps={{ shrink: true }}
                      fullWidth
                      size="small"
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": {
                            borderColor: "#eaeded",
                          },
                          "&:hover fieldset": {
                            borderColor: "#0073bb",
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: "#0073bb",
                            borderWidth: "1px",
                          },
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Deployed Before"
                      type="date"
                      value={advancedSearchParams.deploymentDateTo}
                      onChange={(e) =>
                        handleAdvancedSearchChange(
                          "deploymentDateTo",
                          e.target.value
                        )
                      }
                      InputLabelProps={{ shrink: true }}
                      fullWidth
                      size="small"
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": {
                            borderColor: "#eaeded",
                          },
                          "&:hover fieldset": {
                            borderColor: "#0073bb",
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: "#0073bb",
                            borderWidth: "1px",
                          },
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Min Battery Level (%)"
                      type="number"
                      value={advancedSearchParams.batteryLevelMin}
                      onChange={(e) =>
                        handleAdvancedSearchChange(
                          "batteryLevelMin",
                          e.target.value
                        )
                      }
                      InputProps={{ inputProps: { min: 0, max: 100 } }}
                      fullWidth
                      size="small"
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": {
                            borderColor: "#eaeded",
                          },
                          "&:hover fieldset": {
                            borderColor: "#0073bb",
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: "#0073bb",
                            borderWidth: "1px",
                          },
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Min Health Score (%)"
                      type="number"
                      value={advancedSearchParams.healthScoreMin}
                      onChange={(e) =>
                        handleAdvancedSearchChange(
                          "healthScoreMin",
                          e.target.value
                        )
                      }
                      InputProps={{ inputProps: { min: 0, max: 100 } }}
                      fullWidth
                      size="small"
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": {
                            borderColor: "#eaeded",
                          },
                          "&:hover fieldset": {
                            borderColor: "#0073bb",
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: "#0073bb",
                            borderWidth: "1px",
                          },
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={advancedSearchParams.hasWarnings}
                          onChange={(e) =>
                            handleAdvancedSearchChange(
                              "hasWarnings",
                              e.target.checked
                            )
                          }
                          color="primary"
                          sx={{
                            "& .MuiSwitch-switchBase.Mui-checked": {
                              color: "#0073bb",
                            },
                            "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track":
                              {
                                backgroundColor: "#0073bb",
                              },
                          }}
                        />
                      }
                      label={
                        <Typography variant="body2">
                          Show only robots with warnings
                        </Typography>
                      }
                    />
                  </Grid>
                </Grid>

                <Box display="flex" justifyContent="flex-end" mt={2}>
                  <AwsButton
                    variant="text"
                    size="small"
                    onClick={handleResetAdvancedSearch}
                  >
                    Reset
                  </AwsButton>
                  <AwsButton
                    variant="contained"
                    size="small"
                    onClick={handleApplyAdvancedSearch}
                    sx={{ ml: 1 }}
                  >
                    Apply
                  </AwsButton>
                </Box>
              </AwsFilterDropdown>
            </ClickAwayListener>
          </Fade>
        )}
      </Popper>

      {/* Actions Menu */}
      <AwsMenu
        anchorEl={actionsAnchorEl}
        open={Boolean(actionsAnchorEl)}
        onClose={handleActionsClose}
        TransitionComponent={Fade}
        TransitionProps={{ timeout: 200 }}
        PaperProps={{
          elevation: 3,
          sx: { borderRadius: "8px", mt: 1 },
        }}
      >
        <MenuItem onClick={handleActionsClose}>
          <CloudDownloadIcon
            fontSize="small"
            sx={{ mr: 1.5, color: "#0073bb" }}
          />
          Export Selected
        </MenuItem>
        <MenuItem onClick={handleActionsClose}>
          <CloudUploadIcon
            fontSize="small"
            sx={{ mr: 1.5, color: "#0073bb" }}
          />
          Bulk Update
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleDeleteClick} sx={{ color: "#d13212" }}>
          <DeleteIcon fontSize="small" sx={{ mr: 1.5, color: "#d13212" }} />
          Delete Selected
        </MenuItem>
      </AwsMenu>

      {/* Delete Confirmation Dialog */}
      {showConfirmDelete && (
        <Fade in={showConfirmDelete} timeout={200}>
          <Box
            sx={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(0,0,0,0.5)",
              zIndex: 1300,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Zoom in={showConfirmDelete} timeout={300}>
              <Paper
                elevation={4}
                sx={{
                  p: 3,
                  borderRadius: "8px",
                  maxWidth: 400,
                  width: "100%",
                  mx: 2,
                }}
              >
                <Typography
                  variant="h6"
                  color="#d13212"
                  gutterBottom
                  fontWeight={600}
                >
                  Delete {selectedRobots.length}{" "}
                  {selectedRobots.length === 1 ? "Robot" : "Robots"}?
                </Typography>
                <Typography variant="body2" color="#545b64" paragraph>
                  Are you sure you want to delete the selected{" "}
                  {selectedRobots.length === 1 ? "robot" : "robots"}? This
                  action cannot be undone and all associated data will be
                  permanently removed.
                </Typography>
                <Box display="flex" justifyContent="flex-end" gap={1} mt={2}>
                  <AwsButton variant="outlined" onClick={handleCancelDelete}>
                    Cancel
                  </AwsButton>
                  <AwsButton
                    variant="contained"
                    color="error"
                    startIcon={<DeleteIcon />}
                    onClick={handleConfirmDelete}
                    sx={{
                      backgroundColor: "#d13212",
                      "&:hover": {
                        backgroundColor: "#b92d10",
                      },
                    }}
                  >
                    Delete
                  </AwsButton>
                </Box>
              </Paper>
            </Zoom>
          </Box>
        </Fade>
      )}

      {/* No Results Message */}
      {filteredRobots.length === 0 && (
        <Fade in={filteredRobots.length === 0} timeout={500}>
          <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            py={6}
            bgcolor="rgba(0,0,0,0.02)"
            borderRadius={2}
            border="1px dashed #ccc"
          >
            <AwsAvatar
              sx={{ width: 60, height: 60, mb: 2, bgcolor: "rgba(0,0,0,0.05)" }}
            >
              <SearchIcon sx={{ fontSize: 32, color: "#545b64" }} />
            </AwsAvatar>
            <Typography variant="h6" color="#232f3e" gutterBottom>
              No robots found
            </Typography>
            <Typography
              variant="body2"
              color="#545b64"
              align="center"
              sx={{ maxWidth: 400, mb: 2 }}
            >
              {searchQuery
                ? `No robots match your search "${searchQuery}"`
                : activeFilterCount > 0
                ? "No robots match your current filters"
                : "There are no robots in your fleet yet"}
            </Typography>
            {(searchQuery || activeFilterCount > 0) && (
              <AwsButton
                variant="outlined"
                onClick={handleClearAllFilters}
                startIcon={<FilterListIcon />}
              >
                Clear Filters
              </AwsButton>
            )}
            {!searchQuery && activeFilterCount === 0 && (
              <AwsButton
                variant="contained"
                onClick={handleAddRobot}
                startIcon={<AddIcon />}
              >
                Add Your First Robot
              </AwsButton>
            )}
          </Box>
        </Fade>
      )}

      {/* Grid View */}
      {viewMode === "grid" && filteredRobots.length > 0 && (
        <Grid container spacing={3}>
          {displayedRobots.map((robot) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={robot.id}>
              <AwsCard
                onClick={() => handleViewRobot(robot.id)}
                onMouseEnter={() => handleCardHover(robot.id)}
                onMouseLeave={handleCardLeave}
                ishovered={hoveredCardId === robot.id ? "true" : "false"}
                sx={{ cursor: "pointer" }}
              >
                <AwsCardContent>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="flex-start"
                    mb={1}
                  >
                    <AwsChip
                      size="small"
                      label={robot.status}
                      color={getStatusColor(robot.status)}
                      icon={
                        <Box
                          component="span"
                          sx={{
                            display: "flex",
                            "& svg": {
                              fontSize: "0.875rem",
                              color: getStatusColor(robot.status),
                              mr: 0.5,
                            },
                          }}
                        >
                          {getStatusIcon(robot.status)}
                        </Box>
                      }
                    />
                    <Checkbox
                      checked={selectedRobots.includes(robot.id)}
                      onChange={(e) => handleSelectRobot(e, robot.id)}
                      onClick={(e) => e.stopPropagation()}
                      size="small"
                      sx={{
                        color: "rgba(0,0,0,0.2)",
                        "&.Mui-checked": {
                          color: "#0073bb",
                        },
                        padding: 0,
                        marginRight: -0.5,
                      }}
                    />
                  </Box>

                  <AwsCardTitle>{robot.name}</AwsCardTitle>
                  <AwsCardDescription>
                    {robot.model} • {robot.location}
                  </AwsCardDescription>

                  <Box mb={2}>
                    <Grid container spacing={1}>
                      <Grid item xs={6}>
                        <Box display="flex" alignItems="center">
                          <Box
                            sx={{
                              color:
                                robot.batteryLevel > 70
                                  ? "#1d8102"
                                  : robot.batteryLevel > 30
                                  ? "#ff9900"
                                  : "#d13212",
                              mr: 0.5,
                            }}
                          >
                            {getBatteryIcon(robot.batteryLevel)}
                          </Box>
                          <Typography variant="body2" color="#545b64">
                            {robot.batteryLevel}%
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Box display="flex" alignItems="center">
                          <SpeedIcon
                            sx={{
                              color: getStatusColor(robot.status),
                              fontSize: "1rem",
                              mr: 0.5,
                            }}
                          />
                          <Typography variant="body2" color="#545b64">
                            {robot.healthScore}%
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>

                  <Box display="flex" flexWrap="wrap" gap={0.5} mb={2}>
                    {robot.tags.map((tag, index) => (
                      <Chip
                        key={index}
                        label={tag}
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: "0.625rem",
                          backgroundColor: "rgba(0,0,0,0.05)",
                          color: "#545b64",
                        }}
                      />
                    ))}
                  </Box>

                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mt="auto"
                  >
                    <Typography
                      variant="body2"
                      color="#545b64"
                      fontSize="0.75rem"
                    >
                      Next Maintenance: {robot.nextMaintenance}
                    </Typography>

                    <Box
                      className="aws-card-hover-content"
                      sx={{
                        display: "flex",
                        gap: 0.5,
                        opacity: hoveredCardId === robot.id ? 1 : 0,
                        transition:
                          "opacity 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
                      }}
                    >
                      <AwsTooltip title="Edit" arrow placement="top">
                        <IconButton
                          size="small"
                          onClick={(e) => handleEditRobot(e, robot.id)}
                          sx={{
                            color: "#0073bb",
                            padding: "2px",
                          }}
                        >
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </AwsTooltip>
                      <AwsTooltip title="View Details" arrow placement="top">
                        <Box
                          className="aws-card-arrow"
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            color: "#0073bb",
                            transition:
                              "transform 0.25s cubic-bezier(0.25, 0.8, 0.25, 1), opacity 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
                            opacity: 0.7,
                          }}
                        >
                          <NavigateNextIcon fontSize="small" />
                        </Box>
                      </AwsTooltip>
                    </Box>
                  </Box>
                </AwsCardContent>
              </AwsCard>
            </Grid>
          ))}
        </Grid>
      )}

      {/* List View */}
      {viewMode === "list" && filteredRobots.length > 0 && (
        <Box mb={3}>
          <AwsTable>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={
                        selectedRobots.length > 0 &&
                        selectedRobots.length === filteredRobots.length
                      }
                      indeterminate={
                        selectedRobots.length > 0 &&
                        selectedRobots.length < filteredRobots.length
                      }
                      onChange={handleSelectAllRobots}
                      size="small"
                      sx={{
                        color: "rgba(0,0,0,0.2)",
                        "&.Mui-checked": {
                          color: "#0073bb",
                        },
                      }}
                    />
                  </TableCell>
                  <TableCell
                    onClick={() => handleSortChange("name")}
                    sx={{
                      cursor: "pointer",
                      "&:hover": {
                        backgroundColor: "rgba(0,0,0,0.02)",
                      },
                    }}
                  >
                    <Box display="flex" alignItems="center">
                      Name
                      {sortBy === "name" &&
                        (sortDirection === "asc" ? (
                          <ArrowDropUpIcon />
                        ) : (
                          <ArrowDropDownIcon />
                        ))}
                    </Box>
                  </TableCell>
                  <TableCell
                    onClick={() => handleSortChange("status")}
                    sx={{
                      cursor: "pointer",
                      "&:hover": {
                        backgroundColor: "rgba(0,0,0,0.02)",
                      },
                    }}
                  >
                    <Box display="flex" alignItems="center">
                      Status
                      {sortBy === "status" &&
                        (sortDirection === "asc" ? (
                          <ArrowDropUpIcon />
                        ) : (
                          <ArrowDropDownIcon />
                        ))}
                    </Box>
                  </TableCell>
                  <TableCell
                    onClick={() => handleSortChange("model")}
                    sx={{
                      cursor: "pointer",
                      "&:hover": {
                        backgroundColor: "rgba(0,0,0,0.02)",
                      },
                    }}
                  >
                    <Box display="flex" alignItems="center">
                      Model
                      {sortBy === "model" &&
                        (sortDirection === "asc" ? (
                          <ArrowDropUpIcon />
                        ) : (
                          <ArrowDropDownIcon />
                        ))}
                    </Box>
                  </TableCell>
                  <TableCell
                    onClick={() => handleSortChange("location")}
                    sx={{
                      cursor: "pointer",
                      "&:hover": {
                        backgroundColor: "rgba(0,0,0,0.02)",
                      },
                    }}
                  >
                    <Box display="flex" alignItems="center">
                      Location
                      {sortBy === "location" &&
                        (sortDirection === "asc" ? (
                          <ArrowDropUpIcon />
                        ) : (
                          <ArrowDropDownIcon />
                        ))}
                    </Box>
                  </TableCell>
                  <TableCell
                    onClick={() => handleSortChange("batteryLevel")}
                    sx={{
                      cursor: "pointer",
                      "&:hover": {
                        backgroundColor: "rgba(0,0,0,0.02)",
                      },
                    }}
                  >
                    <Box display="flex" alignItems="center">
                      Battery
                      {sortBy === "batteryLevel" &&
                        (sortDirection === "asc" ? (
                          <ArrowDropUpIcon />
                        ) : (
                          <ArrowDropDownIcon />
                        ))}
                    </Box>
                  </TableCell>
                  <TableCell
                    onClick={() => handleSortChange("healthScore")}
                    sx={{
                      cursor: "pointer",
                      "&:hover": {
                        backgroundColor: "rgba(0,0,0,0.02)",
                      },
                    }}
                  >
                    <Box display="flex" alignItems="center">
                      Health Score
                      {sortBy === "healthScore" &&
                        (sortDirection === "asc" ? (
                          <ArrowDropUpIcon />
                        ) : (
                          <ArrowDropDownIcon />
                        ))}
                    </Box>
                  </TableCell>
                  <TableCell
                    onClick={() => handleSortChange("deploymentDate")}
                    sx={{
                      cursor: "pointer",
                      "&:hover": {
                        backgroundColor: "rgba(0,0,0,0.02)",
                      },
                    }}
                  >
                    <Box display="flex" alignItems="center">
                      Deployed
                      {sortBy === "deploymentDate" &&
                        (sortDirection === "asc" ? (
                          <ArrowDropUpIcon />
                        ) : (
                          <ArrowDropDownIcon />
                        ))}
                    </Box>
                  </TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {displayedRobots.map((robot) => (
                  <TableRow
                    key={robot.id}
                    hover
                    onClick={() => handleViewRobot(robot.id)}
                    sx={{
                      cursor: "pointer",
                      "&:hover .row-actions": {
                        opacity: 1,
                      },
                    }}
                  >
                    <TableCell padding="checkbox">
                      <Checkbox
                        checked={selectedRobots.includes(robot.id)}
                        onChange={(e) => handleSelectRobot(e, robot.id)}
                        onClick={(e) => e.stopPropagation()}
                        size="small"
                        sx={{
                          color: "rgba(0,0,0,0.2)",
                          "&.Mui-checked": {
                            color: "#0073bb",
                          },
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Box display="flex" alignItems="center">
                        <AwsAvatar
                          sx={{
                            width: 32,
                            height: 32,
                            mr: 1.5,
                            bgcolor: "rgba(0,115,187,0.1)",
                          }}
                        >
                          <RobotIcon fontSize="small" />
                        </AwsAvatar>
                        <Box>
                          <Typography
                            variant="body2"
                            fontWeight={500}
                            color="#232f3e"
                          >
                            {robot.name}
                          </Typography>
                          <Typography
                            variant="body2"
                            color="#545b64"
                            fontSize="0.75rem"
                          >
                            {robot.id}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <AwsChip
                        size="small"
                        label={robot.status}
                        color={getStatusColor(robot.status)}
                        icon={
                          <Box
                            component="span"
                            sx={{
                              display: "flex",
                              "& svg": {
                                fontSize: "0.875rem",
                                color: getStatusColor(robot.status),
                                mr: 0.5,
                              },
                            }}
                          >
                            {getStatusIcon(robot.status)}
                          </Box>
                        }
                      />
                    </TableCell>
                    <TableCell>{robot.model}</TableCell>
                    <TableCell>{robot.location}</TableCell>
                    <TableCell>
                      <Box display="flex" alignItems="center">
                        <Box
                          sx={{
                            color:
                              robot.batteryLevel > 70
                                ? "#1d8102"
                                : robot.batteryLevel > 30
                                ? "#ff9900"
                                : "#d13212",
                            mr: 0.5,
                          }}
                        >
                          {getBatteryIcon(robot.batteryLevel)}
                        </Box>
                        <Typography variant="body2">
                          {robot.batteryLevel}%
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box display="flex" alignItems="center">
                        <Box width="60px" mr={1}>
                          <Box
                            sx={{
                              height: 6,
                              width: "100%",
                              backgroundColor: "#eaeded",
                              borderRadius: 3,
                              overflow: "hidden",
                              position: "relative",
                            }}
                          >
                            <Box
                              sx={{
                                height: "100%",
                                width: `${robot.healthScore}%`,
                                backgroundColor:
                                  robot.healthScore > 70
                                    ? "#1d8102"
                                    : robot.healthScore > 50
                                    ? "#ff9900"
                                    : "#d13212",
                                borderRadius: 3,
                              }}
                            />
                          </Box>
                        </Box>
                        <Typography variant="body2">
                          {robot.healthScore}%
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>{robot.deploymentDate}</TableCell>
                    <TableCell>
                      <Box
                        display="flex"
                        gap={0.5}
                        className="row-actions"
                        sx={{
                          opacity: 0,
                          transition:
                            "opacity 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)",
                        }}
                      >
                        <AwsTooltip title="Edit" arrow placement="top">
                          <IconButton
                            size="small"
                            onClick={(e) => handleEditRobot(e, robot.id)}
                            sx={{ color: "#0073bb" }}
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </AwsTooltip>
                        <AwsTooltip title="View Details" arrow placement="top">
                          <IconButton size="small" sx={{ color: "#0073bb" }}>
                            <NavigateNextIcon fontSize="small" />
                          </IconButton>
                        </AwsTooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </AwsTable>

          {/* Pagination */}
          <AwsTablePagination
            component="div"
            count={filteredRobots.length}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            rowsPerPageOptions={[5, 10, 25, 50]}
            labelRowsPerPage="Robots per page:"
          />
        </Box>
      )}
    </AwsPageContainer>
  );
};

export default RobotsScreen;
