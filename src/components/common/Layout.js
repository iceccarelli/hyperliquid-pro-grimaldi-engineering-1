// src/components/common/Layout.js
import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
  Suspense,
  lazy,
  memo,
} from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  Badge,
  useTheme,
  useMediaQuery,
  Container,
  Button,
  Paper,
  ListItemIcon,
  ListItemText,
  List,
  ListItem,
  Divider,
  Drawer,
  Grid,
  Slide,
  useScrollTrigger,
  styled,
  Card,
  CardContent,
  CardActionArea,
} from "@mui/material";

// Core icons loaded immediately - only essential icons
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import CloseIcon from "@mui/icons-material/Close";
import HomeIcon from "@mui/icons-material/Home";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import PersonIcon from "@mui/icons-material/Person";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";

// Create a context for dropdown state
const DropdownContext = React.createContext(null);

// Performance optimized styled components with hardware acceleration
const StyledAppBar = styled(AppBar)(({ theme, iscompact }) => ({
  zIndex: theme.zIndex.drawer + 2,
  backgroundColor: "#232f3e", // AWS-style dark blue
  boxShadow: "none",
  borderBottom: "1px solid rgba(255,255,255,0.1)",
  transition: "all 0.05s cubic-bezier(0.4, 0, 0.2, 1)",
  height:
    iscompact === "true"
      ? theme.breakpoints.down("md")
        ? 50
        : 56
      : theme.breakpoints.down("md")
      ? 56
      : 64,
  willChange: "height, transform",
  transform: "translateZ(0)",
  backfaceVisibility: "hidden",
  perspective: 1000,
}));

const StyledToolbar = styled(Toolbar)(({ theme, iscompact }) => ({
  minHeight:
    iscompact === "true"
      ? theme.breakpoints.down("md")
        ? 50
        : 56
      : theme.breakpoints.down("md")
      ? 56
      : 64,
  padding: theme.breakpoints.down("md")
    ? theme.spacing(0, 1)
    : theme.spacing(0, 2),
  transition: "all 0.05s cubic-bezier(0.4, 0, 0.2, 1)",
  willChange: "min-height",
  transform: "translateZ(0)",
}));

const LogoWrapper = styled(Typography)(({ theme, iscompact }) => ({
  fontWeight: 700,
  color: "#ffffff",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  marginRight: theme.spacing(3),
  transition: "all 0.05s cubic-bezier(0.4, 0, 0.2, 1)",
  fontSize: iscompact === "true" ? "1.1rem" : "1.25rem",
  willChange: "transform",
  transform: "translateZ(0)",
  "&:hover": {
    transform: "scale(1.02) translateZ(0)",
    transition: "transform 0.05s cubic-bezier(0.4, 0, 0.2, 1)",
  },
}));

const NavButton = styled(Button)(({ theme, isactive }) => ({
  color: isactive === "true" ? "#ffffff" : "rgba(255, 255, 255, 0.8)",
  textTransform: "none",
  fontWeight: 500,
  fontSize: "0.95rem",
  padding: theme.spacing(1, 1.5),
  minWidth: 0,
  marginRight: theme.spacing(0.5),
  position: "relative",
  transition: "all 0.05s cubic-bezier(0.4, 0, 0.2, 1)",
  willChange: "transform, background-color, color",
  transform: "translateZ(0)",
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    color: "#ffffff",
    transform: "translateY(-1px) translateZ(0)",
  },
  "&::after":
    isactive === "true"
      ? {
          content: '""',
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%) translateZ(0)",
          width: "80%",
          height: 3,
          backgroundColor: "#FF9900", // AWS orange
          borderRadius: "3px 3px 0 0",
          transition: "width 0.05s cubic-bezier(0.4, 0, 0.2, 1)",
          willChange: "width",
        }
      : {},
  "&:hover::after":
    isactive === "true"
      ? {
          width: "90%",
        }
      : {},
}));

// New styled component for the overlay
const OverlayBackdrop = styled(Box)(({ theme }) => ({
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.5)", // Semi-transparent black overlay
  zIndex: theme.zIndex.drawer + 1,
  opacity: 0,
  visibility: "hidden",
  pointerEvents: "none",
  transition: "opacity 0.1s ease-in-out",
  "&.visible": {
    opacity: 1,
    visibility: "visible",
    pointerEvents: "auto",
  },
}));

// Enhanced dropdown content with AWS-style appearance
const DropdownContent = styled(Paper)(({ theme }) => ({
  width: "100%",
  maxWidth: 1200,
  overflow: "hidden",
  borderRadius: theme.shape.borderRadius,
  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)",
  padding: theme.spacing(2, 3),
  zIndex: theme.zIndex.drawer + 3,
  position: "absolute",
  left: "50%",
  transform: "translateX(-50%)",
  opacity: 0,
  visibility: "hidden",
  pointerEvents: "none",
  transition: "opacity 0.1s ease-in-out, transform 0.1s ease-in-out",
  "&.visible": {
    opacity: 1,
    visibility: "visible",
    pointerEvents: "auto",
    transform: "translateX(-50%) translateY(0)",
  },
  "&.hidden": {
    opacity: 0,
    visibility: "hidden",
    pointerEvents: "none",
    transform: "translateX(-50%) translateY(-10px)",
  },
}));

// User dropdown content with AWS-style appearance
const UserDropdownContent = styled(Paper)(({ theme }) => ({
  width: 280,
  overflow: "hidden",
  borderRadius: theme.shape.borderRadius,
  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)",
  padding: theme.spacing(2),
  zIndex: theme.zIndex.drawer + 3,
  position: "absolute",
  right: 0,
  top: "100%",
  opacity: 0,
  visibility: "hidden",
  pointerEvents: "none",
  transition: "opacity 0.1s ease-in-out, transform 0.1s ease-in-out",
  "&.visible": {
    opacity: 1,
    visibility: "visible",
    pointerEvents: "auto",
    transform: "translateY(0)",
  },
  "&.hidden": {
    opacity: 0,
    visibility: "hidden",
    pointerEvents: "none",
    transform: "translateY(-10px)",
  },
}));

const IconButtonWithRipple = styled(IconButton)(({ theme }) => ({
  position: "relative",
  overflow: "hidden",
  transition: "background-color 0.05s cubic-bezier(0.4, 0, 0.2, 1)",
  willChange: "background-color",
  transform: "translateZ(0)",
  "&:after": {
    content: '""',
    position: "absolute",
    top: "50%",
    left: "50%",
    width: 0,
    height: 0,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: "50%",
    transform: "translate(-50%, -50%) translateZ(0)",
    transition:
      "width 0.2s ease-out, height 0.2s ease-out, opacity 0.2s ease-out",
    opacity: 0,
    zIndex: -1,
    willChange: "width, height, opacity",
  },
  "&:hover:after": {
    width: 60,
    height: 60,
    opacity: 1,
  },
  "&:active:after": {
    width: 70,
    height: 70,
    opacity: 0.3,
    transition:
      "width 0.05s ease-out, height 0.05s ease-out, opacity 0.05s ease-out",
  },
}));

const UserButton = styled(Button)(({ theme }) => ({
  color: "inherit",
  textTransform: "none",
  transition: "all 0.05s cubic-bezier(0.4, 0, 0.2, 1)",
  willChange: "transform, background-color",
  transform: "translateZ(0)",
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    transform: "translateY(-1px) translateZ(0)",
  },
  "& .MuiAvatar-root": {
    transition: "transform 0.05s cubic-bezier(0.4, 0, 0.2, 1)",
    willChange: "transform",
  },
  "&:hover .MuiAvatar-root": {
    transform: "scale(1.05) translateZ(0)",
  },
}));

// Dropdown category heading
const CategoryHeading = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  fontSize: "16px",
  marginBottom: theme.spacing(1.5),
  color: "#232f3e",
}));

// Dropdown item link
const DropdownLink = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0.75, 1),
  borderRadius: theme.shape.borderRadius,
  cursor: "pointer",
  transition: "all 0.1s ease",
  display: "flex",
  alignItems: "center",
  "&:hover": {
    backgroundColor: "rgba(0, 115, 187, 0.08)",
    transform: "translateX(2px)",
  },
  "& .MuiListItemIcon-root": {
    minWidth: 36,
  },
  "& .MuiTypography-root": {
    fontSize: "14px",
  },
  "& .MuiTypography-secondary": {
    fontSize: "12px",
    color: theme.palette.text.secondary,
    marginTop: 2,
  },
}));

// Close button for dropdown
const CloseButton = styled(IconButton)(({ theme }) => ({
  position: "absolute",
  top: 8,
  right: 8,
  padding: 4,
  zIndex: 1,
  color: theme.palette.text.secondary,
  "&:hover": {
    backgroundColor: "rgba(0, 0, 0, 0.04)",
  },
}));

// AWS-style card with hover effects
const AwsCard = styled(Card)(({ theme }) => ({
  height: "100%",
  display: "flex",
  flexDirection: "column",
  borderRadius: theme.shape.borderRadius,
  transition: "all 0.2s ease-in-out",
  boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
  position: "relative",
  overflow: "hidden",
  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
    "& .aws-card-arrow": {
      transform: "translateX(4px)",
      opacity: 1,
    },
    "& .aws-card-action-area::before": {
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
    backgroundColor: "#FF9900",
    transition: "height 0.2s ease-in-out",
  },
  "&:hover::before": {
    height: "100%",
  },
}));

const AwsCardActionArea = styled(CardActionArea)(({ theme }) => ({
  flexGrow: 1,
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  padding: theme.spacing(2),
  position: "relative",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,115,187,0.02)",
    opacity: 0,
    transition: "opacity 0.2s ease-in-out",
    zIndex: 0,
  },
}));

const AwsCardCategory = styled(Typography)(({ theme }) => ({
  fontSize: "0.875rem",
  color: theme.palette.text.secondary,
  marginBottom: theme.spacing(1),
  fontWeight: 500,
}));

const AwsCardTitle = styled(Typography)(({ theme }) => ({
  fontSize: "1.25rem",
  fontWeight: 600,
  marginBottom: theme.spacing(1),
  color: "#232f3e",
}));

const AwsCardDescription = styled(Typography)(({ theme }) => ({
  fontSize: "0.875rem",
  color: theme.palette.text.secondary,
  marginBottom: theme.spacing(2),
}));

const AwsCardArrow = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  marginTop: "auto",
  transition: "transform 0.2s ease-in-out, opacity 0.2s ease-in-out",
  opacity: 0.7,
  "& svg": {
    fontSize: "1.25rem",
    color: theme.palette.primary.main,
  },
}));

// Smooth scroll transition component with performance optimization
const HideOnScroll = memo(function HideOnScroll(props) {
  const { children, window } = props;
  const trigger = useScrollTrigger({
    target: window ? window() : undefined,
    threshold: 10, // Add threshold to reduce sensitivity
  });

  return (
    <Slide appear={false} direction="down" in={!trigger} timeout={80}>
      {children}
    </Slide>
  );
});

// Lazy load Footer component with prefetching
const Footer = lazy(() => {
  // Prefetch the Footer component after initial render
  const prefetchFooter = () => import("./Footer");
  prefetchFooter();
  return prefetchFooter();
});

// Optimized icon loading system
const iconCache = {};

// Dynamic icon loader with caching
const loadIcon = async (name) => {
  if (iconCache[name]) return iconCache[name];

  try {
    const module = await import(`@mui/icons-material/${name}`);
    iconCache[name] = module.default;
    return module.default;
  } catch (error) {
    console.error(`Failed to load icon: ${name}`, error);
    return null;
  }
};

// Dynamic Icon component with caching
const DynamicIcon = memo(({ name, ...props }) => {
  const [Icon, setIcon] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadIconComponent = async () => {
      const IconComponent = await loadIcon(name);
      if (isMounted) setIcon(() => IconComponent);
    };

    loadIconComponent();

    return () => {
      isMounted = false;
    };
  }, [name]);

  if (!Icon)
    return (
      <span style={{ width: 24, height: 24, display: "inline-block" }}></span>
    );

  return <Icon {...props} />;
});

// Main Layout component
const Layout = memo((props) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const navigate = useNavigate();
  const location = useLocation();
  const [isCompact, setIsCompact] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // State for active dropdown
  const [activeDropdown, setActiveDropdown] = useState(null);

  // Refs for dropdown containers
  const dropdownRefs = useRef({});
  const navButtonRefs = useRef({});
  const headerRef = useRef(null);

  // Track mouse position for better hover detection
  const mousePositionRef = useRef({ x: 0, y: 0 });

  // Register dropdown ref
  const registerDropdownRef = useCallback((key, ref) => {
    if (ref) {
      dropdownRefs.current[key] = ref;
    }
  }, []);

  // Register nav button ref
  const registerNavButtonRef = useCallback((key, ref) => {
    if (ref) {
      navButtonRefs.current[key] = ref;
    }
  }, []);

  // Safe element contains check that handles null relatedTarget
  const safeElementContains = useCallback((element, target) => {
    if (!element || !target) return false;
    try {
      return element.contains(target);
    } catch (e) {
      return false;
    }
  }, []);

  // Handle mouse enter on nav button - instantaneous response
  const handleNavButtonMouseEnter = useCallback((key) => {
    // Immediately set active dropdown without any delay
    setActiveDropdown(key);
  }, []);

  // Handle mouse leave on nav button
  const handleNavButtonMouseLeave = useCallback(
    (event) => {
      // Safely check if mouse is moving to the dropdown
      const relatedTarget = event.relatedTarget;
      const currentDropdown = dropdownRefs.current[activeDropdown];

      if (
        currentDropdown &&
        safeElementContains(currentDropdown, relatedTarget)
      ) {
        // Mouse is moving to the dropdown, don't close it
        return;
      }

      // Check if mouse is moving to another nav button
      let movingToAnotherNavButton = false;
      Object.keys(navButtonRefs.current).forEach((key) => {
        const navButton = navButtonRefs.current[key];
        if (navButton && safeElementContains(navButton, relatedTarget)) {
          movingToAnotherNavButton = true;
        }
      });

      if (!movingToAnotherNavButton) {
        // Mouse is not moving to another nav button or dropdown, close it
        setActiveDropdown(null);
      }
    },
    [activeDropdown, safeElementContains]
  );

  // Handle mouse enter on dropdown content
  const handleDropdownMouseEnter = useCallback((key) => {
    // Keep dropdown open
    setActiveDropdown(key);
  }, []);

  // Handle mouse leave on dropdown content
  const handleDropdownMouseLeave = useCallback(
    (event) => {
      // Safely check if mouse is moving to a nav button
      const relatedTarget = event.relatedTarget;

      let movingToNavButton = false;
      Object.keys(navButtonRefs.current).forEach((key) => {
        const navButton = navButtonRefs.current[key];
        if (navButton && safeElementContains(navButton, relatedTarget)) {
          movingToNavButton = true;
        }
      });

      if (!movingToNavButton) {
        // Mouse is not moving to a nav button, close dropdown
        setActiveDropdown(null);
      }
    },
    [safeElementContains]
  );

  // Track mouse position for better hover detection
  useEffect(() => {
    const handleMouseMove = (e) => {
      mousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // Handle overlay click to close dropdown
  const handleOverlayClick = useCallback(() => {
    setActiveDropdown(null);
  }, []);

  // Handle close button click
  const handleCloseButtonClick = useCallback(() => {
    setActiveDropdown(null);
  }, []);

  // Handle window click to close dropdown when clicking outside
  useEffect(() => {
    const handleWindowClick = (e) => {
      // Skip if no active dropdown
      if (!activeDropdown) return;

      // Check if click is outside all dropdowns and nav buttons
      let isOutside = true;

      // Check if click is inside any dropdown
      Object.keys(dropdownRefs.current).forEach((key) => {
        const ref = dropdownRefs.current[key];
        if (ref && safeElementContains(ref, e.target)) {
          isOutside = false;
        }
      });

      // Check if click is inside any nav button
      Object.keys(navButtonRefs.current).forEach((key) => {
        const ref = navButtonRefs.current[key];
        if (ref && safeElementContains(ref, e.target)) {
          isOutside = false;
        }
      });

      // If click is outside, close dropdown
      if (isOutside) {
        setActiveDropdown(null);
      }
    };

    window.addEventListener("click", handleWindowClick);
    return () => {
      window.removeEventListener("click", handleWindowClick);
    };
  }, [activeDropdown, safeElementContains]);

  // Handle navigation
  const handleNavigation = useCallback(
    (path) => {
      navigate(path);
      setActiveDropdown(null); // Close dropdown after navigation
    },
    [navigate, setActiveDropdown]
  );

  // Toggle mobile drawer
  const toggleMobileDrawer = useCallback(() => {
    setMobileDrawerOpen((prev) => !prev);
  }, []);

  // Check if path is active
  const isPathActive = useCallback(
    (path) => {
      return (
        location.pathname === path || location.pathname.startsWith(`${path}/`)
      );
    },
    [location.pathname]
  );

  // Listen for scroll to make header compact - using passive event listener for performance
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsCompact(scrollPosition > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Prefetch critical resources
  useEffect(() => {
    // Prefetch important icons
    const criticalIcons = [
      "Dashboard",
      "SmartToy",
      "Assignment",
      "Business",
      "Map",
      "BarChart",
      "Book",
      "Notifications",
      "Help",
      "Add",
    ];

    criticalIcons.forEach((icon) => {
      loadIcon(icon);
    });

    // Prefetch Footer component
    const prefetchFooter = () => import("./Footer");
    prefetchFooter();
  }, []);

  // Create dropdown context value
  const dropdownContextValue = useMemo(
    () => ({
      activeDropdown,
      registerDropdownRef,
      registerNavButtonRef,
      handleNavButtonMouseEnter,
      handleNavButtonMouseLeave,
      handleDropdownMouseEnter,
      handleDropdownMouseLeave,
      handleOverlayClick,
      handleCloseButtonClick,
    }),
    [
      activeDropdown,
      registerDropdownRef,
      registerNavButtonRef,
      handleNavButtonMouseEnter,
      handleNavButtonMouseLeave,
      handleDropdownMouseEnter,
      handleDropdownMouseLeave,
      handleOverlayClick,
      handleCloseButtonClick,
    ]
  );

  // NavDropdown component for AWS-style dropdown behavior
  const NavDropdown = memo(({ navKey, buttonContent, children }) => {
    const dropdownRef = useRef(null);
    const navButtonRef = useRef(null);
    const isActive = activeDropdown === navKey;

    // Register refs on mount
    useEffect(() => {
      registerDropdownRef(navKey, dropdownRef.current);
      registerNavButtonRef(navKey, navButtonRef.current);
    }, []);

    return (
      <>
        <Box
          ref={navButtonRef}
          onMouseEnter={() => handleNavButtonMouseEnter(navKey)}
          onMouseLeave={handleNavButtonMouseLeave}
          sx={{
            position: "relative",
            height: "100%",
            display: "flex",
            alignItems: "center",
          }}
          data-testid={`nav-button-${navKey}`}
        >
          {buttonContent}
        </Box>

        <DropdownContent
          ref={dropdownRef}
          className={isActive ? "visible" : "hidden"}
          onMouseEnter={() => handleDropdownMouseEnter(navKey)}
          onMouseLeave={handleDropdownMouseLeave}
          sx={{
            top: { xs: 56, md: 64 },
            maxHeight: "calc(100vh - 80px)",
            overflowY: "auto",
          }}
          data-testid={`dropdown-${navKey}`}
        >
          <CloseButton onClick={handleCloseButtonClick} size="small">
            <CloseIcon fontSize="small" />
          </CloseButton>
          {children}
        </DropdownContent>
      </>
    );
  });

  // UserNavDropdown component for user profile dropdown
  const UserNavDropdown = memo(({ navKey, buttonContent, children }) => {
    const dropdownRef = useRef(null);
    const navButtonRef = useRef(null);
    const isActive = activeDropdown === navKey;

    // Register refs on mount
    useEffect(() => {
      registerDropdownRef(navKey, dropdownRef.current);
      registerNavButtonRef(navKey, navButtonRef.current);
    }, []);

    return (
      <>
        <Box
          ref={navButtonRef}
          onMouseEnter={() => handleNavButtonMouseEnter(navKey)}
          onMouseLeave={handleNavButtonMouseLeave}
          sx={{
            position: "relative",
            height: "100%",
            display: "flex",
            alignItems: "center",
          }}
          data-testid={`nav-button-${navKey}`}
        >
          {buttonContent}
        </Box>

        <UserDropdownContent
          ref={dropdownRef}
          className={isActive ? "visible" : "hidden"}
          onMouseEnter={() => handleDropdownMouseEnter(navKey)}
          onMouseLeave={handleDropdownMouseLeave}
          sx={{
            top: { xs: 56, md: 64 },
            maxHeight: "calc(100vh - 80px)",
            overflowY: "auto",
          }}
          data-testid={`dropdown-${navKey}`}
        >
          {children}
        </UserDropdownContent>
      </>
    );
  });

  // AWS-style product card component
  const ProductCard = memo(({ category, title, description, onClick }) => {
    return (
      <AwsCard>
        <AwsCardActionArea onClick={onClick} className="aws-card-action-area">
          <AwsCardCategory>{category}</AwsCardCategory>
          <AwsCardTitle variant="h5">{title}</AwsCardTitle>
          <AwsCardDescription>{description}</AwsCardDescription>
          <AwsCardArrow className="aws-card-arrow">
            <ArrowForwardIcon />
          </AwsCardArrow>
        </AwsCardActionArea>
      </AwsCard>
    );
  });

  // Memoized dropdown content components for performance
  const RobotsDropdownContent = useMemo(
    () => (
      <Grid container spacing={3}>
        <Grid item xs={12} sm={4}>
          <CategoryHeading>Manage Robots</CategoryHeading>
          <List disablePadding>
            <DropdownLink onClick={() => handleNavigation("/robots")}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="SmartToy" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>Robot Fleet</Typography>
                <Typography variant="body2" color="text.secondary">
                  View and manage all robots
                </Typography>
              </Box>
            </DropdownLink>
            <DropdownLink onClick={() => handleNavigation("/robots/add")}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="Add" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>Add New Robot</Typography>
                <Typography variant="body2" color="text.secondary">
                  Register a new robot in the system
                </Typography>
              </Box>
            </DropdownLink>
            <DropdownLink
              onClick={() => handleNavigation("/robots/maintenance")}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="Schedule" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>Maintenance Schedule</Typography>
                <Typography variant="body2" color="text.secondary">
                  Plan and track robot maintenance
                </Typography>
              </Box>
            </DropdownLink>
          </List>
        </Grid>
        <Grid item xs={12} sm={4}>
          <CategoryHeading>Robot Types</CategoryHeading>
          <List disablePadding>
            <DropdownLink onClick={() => handleNavigation("/robots/cleaning")}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="CleaningServices" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>Cleaning Robots</Typography>
                <Typography variant="body2" color="text.secondary">
                  Automated cleaning solutions
                </Typography>
              </Box>
            </DropdownLink>
            <DropdownLink
              onClick={() => handleNavigation("/robots/maintenance-bots")}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="Build" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>Maintenance Robots</Typography>
                <Typography variant="body2" color="text.secondary">
                  Repair and maintenance automation
                </Typography>
              </Box>
            </DropdownLink>
          </List>
        </Grid>
        <Grid item xs={12} sm={4}>
          <CategoryHeading>Resources</CategoryHeading>
          <List disablePadding>
            <DropdownLink
              onClick={() => handleNavigation("/robots/documentation")}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="MenuBook" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>Documentation</Typography>
                <Typography variant="body2" color="text.secondary">
                  Technical guides and manuals
                </Typography>
              </Box>
            </DropdownLink>
            <DropdownLink onClick={() => handleNavigation("/robots/training")}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="School" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>Training</Typography>
                <Typography variant="body2" color="text.secondary">
                  Learn how to operate robots
                </Typography>
              </Box>
            </DropdownLink>
          </List>
        </Grid>
      </Grid>
    ),
    [handleNavigation]
  );

  const BookingsDropdownContent = useMemo(
    () => (
      <Grid container spacing={3}>
        <Grid item xs={12} sm={4}>
          <CategoryHeading>Manage Bookings</CategoryHeading>
          <List disablePadding>
            <DropdownLink onClick={() => handleNavigation("/bookings")}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="Assignment" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>All Bookings</Typography>
                <Typography variant="body2" color="text.secondary">
                  View and manage all bookings
                </Typography>
              </Box>
            </DropdownLink>
            <DropdownLink onClick={() => handleNavigation("/bookings/create")}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="Add" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>Create Booking</Typography>
                <Typography variant="body2" color="text.secondary">
                  Schedule a new robot booking
                </Typography>
              </Box>
            </DropdownLink>
          </List>
        </Grid>
        <Grid item xs={12} sm={4}>
          <CategoryHeading>Booking Types</CategoryHeading>
          <List disablePadding>
            <DropdownLink
              onClick={() => handleNavigation("/bookings/recurring")}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="EventNote" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>Recurring Bookings</Typography>
                <Typography variant="body2" color="text.secondary">
                  Regular scheduled services
                </Typography>
              </Box>
            </DropdownLink>
            <DropdownLink
              onClick={() => handleNavigation("/bookings/one-time")}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="Send" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>One-time Bookings</Typography>
                <Typography variant="body2" color="text.secondary">
                  Single service appointments
                </Typography>
              </Box>
            </DropdownLink>
          </List>
        </Grid>
        <Grid item xs={12} sm={4}>
          <CategoryHeading>Reports</CategoryHeading>
          <List disablePadding>
            <DropdownLink onClick={() => handleNavigation("/bookings/reports")}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="Assessment" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>Booking Reports</Typography>
                <Typography variant="body2" color="text.secondary">
                  Analytics and performance data
                </Typography>
              </Box>
            </DropdownLink>
          </List>
        </Grid>
      </Grid>
    ),
    [handleNavigation]
  );

  const ClientsDropdownContent = useMemo(
    () => (
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <CategoryHeading>Client Management</CategoryHeading>
          <List disablePadding>
            <DropdownLink onClick={() => handleNavigation("/clients")}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="Business" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>All Clients</Typography>
                <Typography variant="body2" color="text.secondary">
                  View and manage client accounts
                </Typography>
              </Box>
            </DropdownLink>
            <DropdownLink
              onClick={() => handleNavigation("/clients/corporate")}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="Apartment" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>Corporate Clients</Typography>
                <Typography variant="body2" color="text.secondary">
                  Business and enterprise accounts
                </Typography>
              </Box>
            </DropdownLink>
            <DropdownLink
              onClick={() => handleNavigation("/clients/individual")}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="People" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>Individual Clients</Typography>
                <Typography variant="body2" color="text.secondary">
                  Personal and residential accounts
                </Typography>
              </Box>
            </DropdownLink>
          </List>
        </Grid>
      </Grid>
    ),
    [handleNavigation]
  );

  const AnalyticsDropdownContent = useMemo(
    () => (
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <CategoryHeading>Performance Analytics</CategoryHeading>
          <List disablePadding>
            <DropdownLink onClick={() => handleNavigation("/analytics/")}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="Dashboard" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>Analytics Dashboard</Typography>
                <Typography variant="body2" color="text.secondary">
                  Overview of key metrics
                </Typography>
              </Box>
            </DropdownLink>
            <DropdownLink onClick={() => handleNavigation("/analytics/robots")}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="PieChart" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>Robot Performance</Typography>
                <Typography variant="body2" color="text.secondary">
                  Efficiency and utilization metrics
                </Typography>
              </Box>
            </DropdownLink>
          </List>
        </Grid>
        <Grid item xs={12} sm={6}>
          <CategoryHeading>Business Intelligence</CategoryHeading>
          <List disablePadding>
            <DropdownLink
              onClick={() => handleNavigation("/analytics/financial")}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="AccountBalance" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>Financial Reports</Typography>
                <Typography variant="body2" color="text.secondary">
                  Revenue and cost analysis
                </Typography>
              </Box>
            </DropdownLink>
            <DropdownLink onClick={() => handleNavigation("/analytics/trends")}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="Timeline" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>Trend Analysis</Typography>
                <Typography variant="body2" color="text.secondary">
                  Long-term performance trends
                </Typography>
              </Box>
            </DropdownLink>
          </List>
        </Grid>
      </Grid>
    ),
    [handleNavigation]
  );

  const KnowledgeBaseDropdownContent = useMemo(
    () => (
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <CategoryHeading>Documentation</CategoryHeading>
          <List disablePadding>
            <DropdownLink onClick={() => handleNavigation("/knowledge-base/")}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="MenuBook" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>User Guides</Typography>
                <Typography variant="body2" color="text.secondary">
                  How to use the platform
                </Typography>
              </Box>
            </DropdownLink>
            <DropdownLink
              onClick={() => handleNavigation("/knowledge/technical")}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="Build" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>Technical Documentation</Typography>
                <Typography variant="body2" color="text.secondary">
                  Specifications and requirements
                </Typography>
              </Box>
            </DropdownLink>
          </List>
        </Grid>
        <Grid item xs={12} sm={6}>
          <CategoryHeading>Support</CategoryHeading>
          <List disablePadding>
            <DropdownLink onClick={() => handleNavigation("/knowledge/faq")}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="LiveHelp" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>FAQ</Typography>
                <Typography variant="body2" color="text.secondary">
                  Frequently asked questions
                </Typography>
              </Box>
            </DropdownLink>
            <DropdownLink
              onClick={() => handleNavigation("/knowledge/training")}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="School" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>Training Materials</Typography>
                <Typography variant="body2" color="text.secondary">
                  Learn how to use the system
                </Typography>
              </Box>
            </DropdownLink>
          </List>
        </Grid>
      </Grid>
    ),
    [handleNavigation]
  );

  const LocationsDropdownContent = useMemo(
    () => (
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <CategoryHeading>Location Management</CategoryHeading>
          <List disablePadding>
            <DropdownLink onClick={() => handleNavigation("/locations")}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="Map" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>All Locations</Typography>
                <Typography variant="body2" color="text.secondary">
                  View and manage service locations
                </Typography>
              </Box>
            </DropdownLink>
            <DropdownLink onClick={() => handleNavigation("/locations/add")}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="Add" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>Add New Location</Typography>
                <Typography variant="body2" color="text.secondary">
                  Register a new service location
                </Typography>
              </Box>
            </DropdownLink>
          </List>
        </Grid>
        <Grid item xs={12} sm={6}>
          <CategoryHeading>Location Types</CategoryHeading>
          <List disablePadding>
            <DropdownLink
              onClick={() => handleNavigation("/locations/commercial")}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DynamicIcon name="Apartment" fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>Commercial Properties</Typography>
                <Typography variant="body2" color="text.secondary">
                  Office buildings and retail spaces
                </Typography>
              </Box>
            </DropdownLink>
            <DropdownLink
              onClick={() => handleNavigation("/locations/residential")}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <HomeIcon fontSize="small" />
              </ListItemIcon>
              <Box>
                <Typography>Residential Properties</Typography>
                <Typography variant="body2" color="text.secondary">
                  Homes and apartment buildings
                </Typography>
              </Box>
            </DropdownLink>
          </List>
        </Grid>
      </Grid>
    ),
    [handleNavigation]
  );

  // User profile dropdown content
  const UserProfileDropdownContent = useMemo(
    () => (
      <Box>
        <Box sx={{ p: 2, borderBottom: "1px solid #eaeded" }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
            John Doe
          </Typography>
          <Typography variant="body2" color="text.secondary">
            john.doe@example.com
          </Typography>
        </Box>
        <List disablePadding>
          <DropdownLink onClick={() => handleNavigation("/profile")}>
            <ListItemIcon sx={{ minWidth: 36 }}>
              <PersonIcon fontSize="small" />
            </ListItemIcon>
            <Typography>My Profile</Typography>
          </DropdownLink>
          <DropdownLink onClick={() => handleNavigation("/settings")}>
            <ListItemIcon sx={{ minWidth: 36 }}>
              <SettingsIcon fontSize="small" />
            </ListItemIcon>
            <Typography>Settings</Typography>
          </DropdownLink>
          <DropdownLink onClick={() => handleNavigation("/logout")}>
            <ListItemIcon sx={{ minWidth: 36 }}>
              <LogoutIcon fontSize="small" />
            </ListItemIcon>
            <Typography>Logout</Typography>
          </DropdownLink>
        </List>
      </Box>
    ),
    [handleNavigation]
  );

  // Example of AWS-style product cards that can be used in content
  const ProductCards = useMemo(
    () => (
      <Grid container spacing={3} sx={{ mt: 4 }}>
        <Grid item xs={12} sm={6} md={4}>
          <ProductCard
            category="Robotics AI"
            title="RoboAssist"
            description="Advanced AI assistant for robot fleet management and optimization"
            onClick={() => handleNavigation("/products/roboassist")}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <ProductCard
            category="Automation"
            title="TaskFlow"
            description="Streamline your workflow with intelligent task automation"
            onClick={() => handleNavigation("/products/taskflow")}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <ProductCard
            category="Analytics"
            title="InsightEngine"
            description="Real-time analytics and reporting for business intelligence"
            onClick={() => handleNavigation("/products/insightengine")}
          />
        </Grid>
      </Grid>
    ),
    [handleNavigation]
  );

  return (
    <DropdownContext.Provider value={dropdownContextValue}>
      <Box
        sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
      >
        <HideOnScroll {...props}>
          <StyledAppBar position="fixed" iscompact={isCompact.toString()}>
            <StyledToolbar iscompact={isCompact.toString()} ref={headerRef}>
              {/* Mobile menu button */}
              {isMobile && (
                <IconButtonWithRipple
                  edge="start"
                  color="inherit"
                  aria-label="menu"
                  onClick={toggleMobileDrawer}
                  sx={{ mr: 1 }}
                >
                  <MenuIcon />
                </IconButtonWithRipple>
              )}

              {/* Logo */}
              <LogoWrapper
                variant="h6"
                iscompact={isCompact.toString()}
                onClick={() => handleNavigation("/")}
              >
                Hyperliquid
              </LogoWrapper>

              {/* Desktop Navigation */}
              {!isMobile && (
                <Box sx={{ display: "flex", height: "100%" }}>
                  {/* Dashboard */}
                  <NavButton
                    color="inherit"
                    isactive={isPathActive("/dashboard").toString()}
                    onClick={() => handleNavigation("/dashboard")}
                  >
                    Dashboard
                  </NavButton>

                  {/* Robots Dropdown */}
                  <NavDropdown
                    navKey="robots"
                    buttonContent={
                      <NavButton
                        color="inherit"
                        isactive={isPathActive("/robots").toString()}
                        endIcon={<ArrowDropDownIcon />}
                      >
                        Robots
                      </NavButton>
                    }
                  >
                    {RobotsDropdownContent}
                  </NavDropdown>

                  {/* Bookings Dropdown */}
                  <NavDropdown
                    navKey="bookings"
                    buttonContent={
                      <NavButton
                        color="inherit"
                        isactive={isPathActive("/bookings").toString()}
                        endIcon={<ArrowDropDownIcon />}
                      >
                        Bookings
                      </NavButton>
                    }
                  >
                    {BookingsDropdownContent}
                  </NavDropdown>

                  {/* Locations Dropdown */}
                  <NavDropdown
                    navKey="locations"
                    buttonContent={
                      <NavButton
                        color="inherit"
                        isactive={isPathActive("/locations").toString()}
                        endIcon={<ArrowDropDownIcon />}
                      >
                        Locations
                      </NavButton>
                    }
                  >
                    {LocationsDropdownContent}
                  </NavDropdown>

                  {/* Clients Dropdown */}
                  <NavDropdown
                    navKey="clients"
                    buttonContent={
                      <NavButton
                        color="inherit"
                        isactive={isPathActive("/clients").toString()}
                        endIcon={<ArrowDropDownIcon />}
                      >
                        Clients
                      </NavButton>
                    }
                  >
                    {ClientsDropdownContent}
                  </NavDropdown>

                  {/* Analytics Dropdown */}
                  <NavDropdown
                    navKey="analytics"
                    buttonContent={
                      <NavButton
                        color="inherit"
                        isactive={isPathActive("/analytics").toString()}
                        endIcon={<ArrowDropDownIcon />}
                      >
                        Analytics
                      </NavButton>
                    }
                  >
                    {AnalyticsDropdownContent}
                  </NavDropdown>

                  {/* Knowledge Base Dropdown */}
                  <NavDropdown
                    navKey="knowledgeBase"
                    buttonContent={
                      <NavButton
                        color="inherit"
                        isactive={isPathActive("/knowledge").toString()}
                        endIcon={<ArrowDropDownIcon />}
                      >
                        Whitepapers
                      </NavButton>
                    }
                  >
                    {KnowledgeBaseDropdownContent}
                  </NavDropdown>
                </Box>
              )}

              <Box sx={{ flexGrow: 1 }} />

              {/* Right side icons */}
              <Box sx={{ display: "flex", alignItems: "center" }}>
                {/* Search button */}
                <IconButtonWithRipple color="inherit" aria-label="search">
                  <SearchIcon />
                </IconButtonWithRipple>

                {/* Notifications */}
                <IconButtonWithRipple
                  color="inherit"
                  aria-label="notifications"
                >
                  <Badge badgeContent={3} color="error">
                    <DynamicIcon name="Notifications" />
                  </Badge>
                </IconButtonWithRipple>

                {/* Help */}
                <IconButtonWithRipple
                  color="inherit"
                  aria-label="help"
                  onClick={() => handleNavigation("/help")}
                >
                  <DynamicIcon name="Help" />
                </IconButtonWithRipple>

                {/* User menu - Updated to use dropdown */}
                <UserNavDropdown
                  navKey="userProfile"
                  buttonContent={
                    <UserButton
                      color="inherit"
                      endIcon={<ArrowDropDownIcon />}
                      startIcon={
                        <Avatar
                          sx={{
                            width: 32,
                            height: 32,
                            backgroundColor: "#FF9900",
                            color: "#232f3e",
                            fontWeight: 600,
                            fontSize: "0.875rem",
                          }}
                        >
                          JD
                        </Avatar>
                      }
                    >
                      John Doe
                    </UserButton>
                  }
                >
                  {UserProfileDropdownContent}
                </UserNavDropdown>
              </Box>
            </StyledToolbar>
          </StyledAppBar>
        </HideOnScroll>

        {/* Overlay for dropdowns */}
        <OverlayBackdrop
          className={activeDropdown ? "visible" : ""}
          onClick={handleOverlayClick}
        />

        {/* Mobile drawer */}
        <Drawer
          anchor="left"
          open={mobileDrawerOpen}
          onClose={toggleMobileDrawer}
          sx={{
            "& .MuiDrawer-paper": {
              width: 280,
              boxSizing: "border-box",
            },
          }}
        >
          {/* Mobile menu content */}
          <Box sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Hyperliquid
            </Typography>
            <List>
              <ListItem
                button
                onClick={() => {
                  handleNavigation("/dashboard");
                  toggleMobileDrawer();
                }}
              >
                <ListItemIcon>
                  <DynamicIcon name="Dashboard" />
                </ListItemIcon>
                <ListItemText primary="Dashboard" />
              </ListItem>
              <ListItem
                button
                onClick={() => {
                  handleNavigation("/robots");
                  toggleMobileDrawer();
                }}
              >
                <ListItemIcon>
                  <DynamicIcon name="SmartToy" />
                </ListItemIcon>
                <ListItemText primary="Robots" />
              </ListItem>
              <ListItem
                button
                onClick={() => {
                  handleNavigation("/bookings");
                  toggleMobileDrawer();
                }}
              >
                <ListItemIcon>
                  <DynamicIcon name="Assignment" />
                </ListItemIcon>
                <ListItemText primary="Bookings" />
              </ListItem>
              <ListItem
                button
                onClick={() => {
                  handleNavigation("/locations");
                  toggleMobileDrawer();
                }}
              >
                <ListItemIcon>
                  <DynamicIcon name="Map" />
                </ListItemIcon>
                <ListItemText primary="Locations" />
              </ListItem>
              <ListItem
                button
                onClick={() => {
                  handleNavigation("/clients");
                  toggleMobileDrawer();
                }}
              >
                <ListItemIcon>
                  <DynamicIcon name="Business" />
                </ListItemIcon>
                <ListItemText primary="Clients" />
              </ListItem>
              <ListItem
                button
                onClick={() => {
                  handleNavigation("/analytics");
                  toggleMobileDrawer();
                }}
              >
                <ListItemIcon>
                  <DynamicIcon name="BarChart" />
                </ListItemIcon>
                <ListItemText primary="Analytics" />
              </ListItem>
              <ListItem
                button
                onClick={() => {
                  handleNavigation("/knowledge-base");
                  toggleMobileDrawer();
                }}
              >
                <ListItemIcon>
                  <DynamicIcon name="Book" />
                </ListItemIcon>
                <ListItemText primary="Whitepapers" />
              </ListItem>
              <Divider sx={{ my: 2 }} />
              <ListItem
                button
                onClick={() => {
                  handleNavigation("/profile");
                  toggleMobileDrawer();
                }}
              >
                <ListItemIcon>
                  <PersonIcon />
                </ListItemIcon>
                <ListItemText primary="My Profile" />
              </ListItem>
              <ListItem
                button
                onClick={() => {
                  handleNavigation("/settings");
                  toggleMobileDrawer();
                }}
              >
                <ListItemIcon>
                  <SettingsIcon />
                </ListItemIcon>
                <ListItemText primary="Settings" />
              </ListItem>
            </List>
          </Box>
        </Drawer>

        {/* Main content */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            pt: { xs: 7, md: 8 },
            pb: 4,
          }}
        >
          <Container maxWidth="xl">
            <Suspense
              fallback={
                <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
                  <Typography>Loading content...</Typography>
                </Box>
              }
            >
              <Outlet />

              {/* Example of AWS-style product cards that can be used in content */}
              {location.pathname === "/" && ProductCards}
            </Suspense>
          </Container>
        </Box>

        {/* Footer with optimized loading */}
        <Suspense
          fallback={
            <Box
              sx={{ p: 3, bgcolor: "#f5f5f5", borderTop: "1px solid #e0e0e0" }}
            >
              <Container maxWidth="xl">
                <Typography
                  variant="body2"
                  color="text.secondary"
                  align="center"
                >
                  Loading footer...
                </Typography>
              </Container>
            </Box>
          }
        >
          <Footer />
        </Suspense>
      </Box>
    </DropdownContext.Provider>
  );
});

export default Layout;
