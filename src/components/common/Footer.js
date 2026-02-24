// src/components/common/Footer.js
import React from "react";
import {
  Box,
  Typography,
  Container,
  Grid,
  Link,
  IconButton,
  Divider,
  List,
  ListItem,
  useMediaQuery,
  useTheme,
  Button,
} from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import LanguageIcon from "@mui/icons-material/Language";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const Footer = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));

  // Footer columns configuration - AWS style
  const footerColumns = [
    {
      title: "Learn About Us",
      links: [
        { text: "About Hyperliquid", href: "/about" },
        { text: "What We Do", href: "/about/what-we-do" },
        { text: "Our Technology", href: "/technology" },
        { text: "Careers", href: "/careers" },
        { text: "Press Releases", href: "/press" },
      ],
    },
    {
      title: "Solutions",
      links: [
        { text: "Airport Cleaning", href: "/solutions/airports" },
        {
          text: "Train Station Maintenance",
          href: "/solutions/train-stations",
        },
        { text: "Commercial Buildings", href: "/solutions/commercial" },
        { text: "Street Cleaning", href: "/solutions/streets" },
        { text: "Case Studies", href: "/case-studies" },
      ],
    },
    {
      title: "Resources",
      links: [
        { text: "Documentation", href: "/docs" },
        { text: "Knowledge Base", href: "/knowledge-base" },
        { text: "Webinars", href: "/webinars" },
        { text: "Blog", href: "/blog" },
        { text: "White Papers", href: "/resources/white-papers" },
      ],
    },
    {
      title: "Support",
      links: [
        { text: "Contact Us", href: "/contact" },
        { text: "Technical Support", href: "/support" },
        { text: "Service Status", href: "/status" },
        { text: "Training", href: "/training" },
        { text: "FAQ", href: "/faq" },
      ],
    },
  ];

  // Bottom footer links
  const bottomLinks = [
    { text: "Privacy Policy", href: "/privacy" },
    { text: "Terms of Service", href: "/terms" },
    { text: "Cookie Preferences", href: "/cookies" },
    { text: "Accessibility", href: "/accessibility" },
  ];

  // Social media links
  const socialLinks = [
    { icon: <TwitterIcon />, href: "https://twitter.com/hyperliquidpro" },
    { icon: <FacebookIcon />, href: "https://facebook.com/hyperliquidpro" },
    {
      icon: <LinkedInIcon />,
      href: "https://linkedin.com/company/hyperliquidpro",
    },
    { icon: <InstagramIcon />, href: "https://instagram.com/hyperliquidpro" },
    { icon: <YouTubeIcon />, href: "https://youtube.com/c/hyperliquidpro" },
  ];

  // Language options
  const languages = [
    "English",
    "Deutsch",
    "Español",
    "Français",
    "Italiano",
    "日本語",
    "한국어",
    "中文 (简体)",
  ];

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#232f3e", // AWS-style dark blue
        color: "white",
        mt: "auto",
      }}
    >
      {/* Main Footer Section */}
      <Container maxWidth="lg" sx={{ pt: 6, pb: 4 }}>
        {/* Footer Columns */}
        <Grid container spacing={4}>
          {/* Company Logo and Social Media - AWS style */}
          <Grid item xs={12} sm={6} md={3} lg={3}>
            <Box sx={{ mb: 2 }}>
              <Typography
                variant="h6"
                gutterBottom
                sx={{ fontWeight: "bold", fontSize: "16px" }}
              >
                Hyperliquid Pro by Grimaldi Engineering
              </Typography>
              <Typography
                variant="body2"
                color="inherit"
                sx={{ mb: 2, fontSize: "14px", opacity: 0.8 }}
              >
                AI-powered robotics for infrastructure cleaning and maintenance
                at scale.
              </Typography>
            </Box>

            {/* Social Media Icons - AWS style */}
            <Typography
              variant="subtitle2"
              sx={{ mb: 1, fontWeight: "bold", fontSize: "14px" }}
            >
              Follow Us
            </Typography>
            <Box sx={{ display: "flex", gap: 1, mb: 3 }}>
              {socialLinks.map((social, index) => (
                <IconButton
                  key={index}
                  component={Link}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    color: "white",
                    p: 0.5,
                    "&:hover": {
                      backgroundColor: "rgba(255,255,255,0.1)",
                    },
                  }}
                  size="small"
                >
                  {social.icon}
                </IconButton>
              ))}
            </Box>

            {/* Language Selector - AWS style */}
            <Button
              startIcon={<LanguageIcon />}
              endIcon={<KeyboardArrowDownIcon />}
              sx={{
                color: "white",
                border: "1px solid rgba(255,255,255,0.3)",
                borderRadius: "2px",
                textTransform: "none",
                fontSize: "14px",
                py: 0.5,
                px: 1,
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.1)",
                  borderColor: "rgba(255,255,255,0.5)",
                },
              }}
            >
              English
            </Button>
          </Grid>

          {/* Footer Navigation Columns - AWS style */}
          {footerColumns.map((column, index) => (
            <Grid item xs={12} sm={6} md={3} lg={2} key={index}>
              <Typography
                variant="subtitle1"
                gutterBottom
                sx={{
                  fontWeight: "bold",
                  fontSize: "16px",
                  mb: 2,
                }}
              >
                {column.title}
              </Typography>
              <List disablePadding>
                {column.links.map((link, linkIndex) => (
                  <ListItem
                    key={linkIndex}
                    disablePadding
                    disableGutters
                    sx={{ mb: 0.5 }}
                  >
                    <Link
                      href={link.href}
                      color="inherit"
                      underline="hover"
                      sx={{
                        fontSize: "14px",
                        opacity: 0.8,
                        "&:hover": {
                          opacity: 1,
                        },
                      }}
                    >
                      {link.text}
                    </Link>
                  </ListItem>
                ))}
              </List>
            </Grid>
          ))}
        </Grid>

        {/* Divider - AWS style */}
        <Divider sx={{ my: 4, borderColor: "rgba(255,255,255,0.1)" }} />

        {/* Bottom Footer - AWS style */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", md: "center" },
          }}
        >
          {/* Copyright */}
          <Typography
            variant="body2"
            color="inherit"
            sx={{
              mb: { xs: 2, md: 0 },
              fontSize: "12px",
              opacity: 0.8,
            }}
          >
            © {new Date().getFullYear()} Hyperliquid Pro. All rights reserved.
          </Typography>

          {/* Bottom Links */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: { xs: 2, md: 3 },
            }}
          >
            {bottomLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                color="inherit"
                underline="hover"
                sx={{
                  fontSize: "12px",
                  opacity: 0.8,
                  "&:hover": {
                    opacity: 1,
                  },
                }}
              >
                {link.text}
              </Link>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
