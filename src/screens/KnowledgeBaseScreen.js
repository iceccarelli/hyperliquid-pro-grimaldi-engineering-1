import React, { useState, useContext } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Avatar,
  IconButton,
  Divider,
  Tabs,
  Tab,
  useTheme,
} from "@mui/material";
import {
  Add as AddIcon,
  MenuBook as KnowledgeIcon,
  Search as SearchIcon,
  Bookmark as BookmarkIcon,
  Category as CategoryIcon,
  Help as HelpIcon,
  QuestionAnswer as FAQIcon,
  VideoLibrary as VideoIcon,
  Description as DocumentIcon,
  Download as DownloadIcon,
} from "@mui/icons-material";
import AppContext from "../contexts/AppContext";

const KnowledgeBaseScreen = () => {
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleCategoryChange = (event) => {
    setSelectedCategory(event.target.value);
  };

  // Mock categories for knowledge base
  const categories = [
    "All",
    "Robot Operation",
    "Maintenance",
    "Troubleshooting",
    "Cleaning Protocols",
    "Safety",
    "Software Updates",
    "Integration",
  ];

  // Mock articles for knowledge base
  const articles = [
    {
      id: "KB001",
      title: "Getting Started with HyperSonic Robots",
      category: "Robot Operation",
      type: "Guide",
      date: "2025-01-15",
      views: 1245,
      excerpt:
        "Learn the basics of operating HyperSonic cleaning robots in various environments.",
    },
    {
      id: "KB002",
      title: "Preventive Maintenance Schedule",
      category: "Maintenance",
      type: "Guide",
      date: "2025-02-10",
      views: 987,
      excerpt:
        "Recommended maintenance schedules to keep your robots operating at peak efficiency.",
    },
    {
      id: "KB003",
      title: "Troubleshooting Common Sensor Issues",
      category: "Troubleshooting",
      type: "Guide",
      date: "2025-02-25",
      views: 1532,
      excerpt:
        "Solutions for common sensor calibration and connectivity problems.",
    },
    {
      id: "KB004",
      title: "Airport Terminal Cleaning Protocols",
      category: "Cleaning Protocols",
      type: "Guide",
      date: "2025-03-05",
      views: 756,
      excerpt:
        "Specialized cleaning protocols for high-traffic airport terminals.",
    },
    {
      id: "KB005",
      title: "Safety Guidelines for Robot Operation",
      category: "Safety",
      type: "Guide",
      date: "2025-03-12",
      views: 892,
      excerpt:
        "Important safety guidelines to follow when operating cleaning robots.",
    },
    {
      id: "KB006",
      title: "Software Update v3.2.1 Release Notes",
      category: "Software Updates",
      type: "Release Notes",
      date: "2025-03-20",
      views: 1123,
      excerpt:
        "Details about the latest software update including new features and bug fixes.",
    },
  ];

  // Mock FAQs for knowledge base
  const faqs = [
    {
      id: "FAQ001",
      question: "How often should I charge my cleaning robot?",
      answer:
        "For optimal performance, we recommend charging your robot after each cleaning cycle. If the battery level drops below 20%, the robot will automatically return to its charging station.",
    },
    {
      id: "FAQ002",
      question:
        "What cleaning solutions are compatible with HyperSonic robots?",
      answer:
        "HyperSonic robots are designed to work with our proprietary cleaning solutions, which are optimized for different surface types. Using non-approved cleaning solutions may void your warranty and potentially damage the robot's systems.",
    },
    {
      id: "FAQ003",
      question: "How do I update my robot's software?",
      answer:
        "Software updates are automatically downloaded when your robot is connected to Wi-Fi. You can also manually check for updates through the Settings menu on the robot's control panel or through the HyperSonic Pro mobile app.",
    },
    {
      id: "FAQ004",
      question: "What is the cleaning capacity of the HyperSonic 3000 model?",
      answer:
        "The HyperSonic 3000 model can clean approximately 1,500 square meters per hour, depending on the environment and level of soiling.",
    },
    {
      id: "FAQ005",
      question: "How do I schedule recurring cleaning tasks?",
      answer:
        "You can schedule recurring cleaning tasks through the Bookings section of the HyperSonic Pro application. Select the location, specify the frequency (daily, weekly, etc.), and assign the appropriate robots.",
    },
  ];

  // Mock videos for knowledge base
  const videos = [
    {
      id: "VID001",
      title: "HyperSonic 3000 Setup Guide",
      duration: "12:45",
      date: "2025-01-20",
      views: 3456,
      thumbnail: "https://example.com/thumbnail1.jpg",
    },
    {
      id: "VID002",
      title: "Advanced Cleaning Techniques",
      duration: "18:30",
      date: "2025-02-15",
      views: 2789,
      thumbnail: "https://example.com/thumbnail2.jpg",
    },
    {
      id: "VID003",
      title: "Maintenance Best Practices",
      duration: "15:20",
      date: "2025-03-10",
      views: 1987,
      thumbnail: "https://example.com/thumbnail3.jpg",
    },
  ];

  // Filter articles based on search query and selected category
  const filteredArticles = articles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Box>
      {/* Header */}
      <Box mb={4}>
        <Typography variant="h4" gutterBottom>
          Knowledge Base
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Access guides, tutorials, and support resources for HyperSonic Pro
        </Typography>
      </Box>

      {/* Search and Filter */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="Search knowledge base..."
                value={searchQuery}
                onChange={handleSearchChange}
                InputProps={{
                  startAdornment: (
                    <SearchIcon sx={{ color: "text.secondary", mr: 1 }} />
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  value={selectedCategory}
                  label="Category"
                  onChange={handleCategoryChange}
                >
                  {categories.map((category) => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={2}>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                startIcon={<HelpIcon />}
              >
                Get Help
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Quick Links */}
      <Box mb={4}>
        <Typography variant="h6" gutterBottom>
          Quick Links
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={6} sm={4} md={2}>
            <Card sx={{ textAlign: "center", height: "100%" }}>
              <CardContent>
                <Avatar
                  sx={{
                    bgcolor: `${theme.palette.primary.main}20`,
                    color: theme.palette.primary.main,
                    width: 56,
                    height: 56,
                    mx: "auto",
                    mb: 2,
                  }}
                >
                  <DocumentIcon fontSize="large" />
                </Avatar>
                <Typography variant="subtitle2">User Manuals</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={4} md={2}>
            <Card sx={{ textAlign: "center", height: "100%" }}>
              <CardContent>
                <Avatar
                  sx={{
                    bgcolor: `${theme.palette.secondary.main}20`,
                    color: theme.palette.secondary.main,
                    width: 56,
                    height: 56,
                    mx: "auto",
                    mb: 2,
                  }}
                >
                  <VideoIcon fontSize="large" />
                </Avatar>
                <Typography variant="subtitle2">Video Tutorials</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={4} md={2}>
            <Card sx={{ textAlign: "center", height: "100%" }}>
              <CardContent>
                <Avatar
                  sx={{
                    bgcolor: `${theme.palette.success.main}20`,
                    color: theme.palette.success.main,
                    width: 56,
                    height: 56,
                    mx: "auto",
                    mb: 2,
                  }}
                >
                  <FAQIcon fontSize="large" />
                </Avatar>
                <Typography variant="subtitle2">FAQs</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={4} md={2}>
            <Card sx={{ textAlign: "center", height: "100%" }}>
              <CardContent>
                <Avatar
                  sx={{
                    bgcolor: `${theme.palette.info.main}20`,
                    color: theme.palette.info.main,
                    width: 56,
                    height: 56,
                    mx: "auto",
                    mb: 2,
                  }}
                >
                  <DownloadIcon fontSize="large" />
                </Avatar>
                <Typography variant="subtitle2">Downloads</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={4} md={2}>
            <Card sx={{ textAlign: "center", height: "100%" }}>
              <CardContent>
                <Avatar
                  sx={{
                    bgcolor: `${theme.palette.warning.main}20`,
                    color: theme.palette.warning.main,
                    width: 56,
                    height: 56,
                    mx: "auto",
                    mb: 2,
                  }}
                >
                  <CategoryIcon fontSize="large" />
                </Avatar>
                <Typography variant="subtitle2">Categories</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={4} md={2}>
            <Card sx={{ textAlign: "center", height: "100%" }}>
              <CardContent>
                <Avatar
                  sx={{
                    bgcolor: `${theme.palette.error.main}20`,
                    color: theme.palette.error.main,
                    width: 56,
                    height: 56,
                    mx: "auto",
                    mb: 2,
                  }}
                >
                  <BookmarkIcon fontSize="large" />
                </Avatar>
                <Typography variant="subtitle2">Bookmarks</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Tabs */}
      <Box sx={{ width: "100%", mb: 4 }}>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            aria-label="knowledge base tabs"
          >
            <Tab
              label="Articles"
              icon={<DocumentIcon />}
              iconPosition="start"
            />
            <Tab label="FAQs" icon={<FAQIcon />} iconPosition="start" />
            <Tab label="Videos" icon={<VideoIcon />} iconPosition="start" />
          </Tabs>
        </Box>

        {/* Articles Tab */}
        {activeTab === 0 && (
          <Box sx={{ mt: 3 }}>
            {filteredArticles.length > 0 ? (
              <Grid container spacing={3}>
                {filteredArticles.map((article) => (
                  <Grid item xs={12} md={6} key={article.id}>
                    <Card sx={{ height: "100%" }}>
                      <CardContent>
                        <Box
                          display="flex"
                          justifyContent="space-between"
                          alignItems="flex-start"
                        >
                          <Box>
                            <Typography variant="h6" gutterBottom>
                              {article.title}
                            </Typography>
                            <Box display="flex" gap={1} mb={1}>
                              <Chip
                                label={article.category}
                                size="small"
                                sx={{
                                  bgcolor: `${theme.palette.primary.main}10`,
                                  color: theme.palette.primary.main,
                                }}
                              />
                              <Chip
                                label={article.type}
                                size="small"
                                sx={{
                                  bgcolor: `${theme.palette.secondary.main}10`,
                                  color: theme.palette.secondary.main,
                                }}
                              />
                            </Box>
                          </Box>
                          <IconButton>
                            <BookmarkIcon />
                          </IconButton>
                        </Box>
                        <Typography
                          variant="body2"
                          color="textSecondary"
                          paragraph
                        >
                          {article.excerpt}
                        </Typography>
                        <Box
                          display="flex"
                          justifyContent="space-between"
                          alignItems="center"
                        >
                          <Typography variant="caption" color="textSecondary">
                            Published: {article.date} • {article.views} views
                          </Typography>
                          <Button size="small" color="primary">
                            Read More
                          </Button>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Box
                sx={{
                  p: 3,
                  textAlign: "center",
                  bgcolor: theme.palette.grey[100],
                  borderRadius: 1,
                }}
              >
                <Typography variant="body1" color="textSecondary">
                  No articles found matching your search criteria.
                </Typography>
              </Box>
            )}
          </Box>
        )}

        {/* FAQs Tab */}
        {activeTab === 1 && (
          <Box sx={{ mt: 3 }}>
            <Card>
              <CardContent>
                {faqs.map((faq, index) => (
                  <Box key={faq.id}>
                    <Box sx={{ py: 2 }}>
                      <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        gutterBottom
                      >
                        {faq.question}
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        {faq.answer}
                      </Typography>
                    </Box>
                    {index < faqs.length - 1 && <Divider />}
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Box>
        )}

        {/* Videos Tab */}
        {activeTab === 2 && (
          <Box sx={{ mt: 3 }}>
            <Grid container spacing={3}>
              {videos.map((video) => (
                <Grid item xs={12} sm={6} md={4} key={video.id}>
                  <Card>
                    <Box
                      sx={{
                        height: 180,
                        bgcolor: theme.palette.grey[200],
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative",
                      }}
                    >
                      <Typography variant="body2" color="textSecondary">
                        Video Thumbnail
                      </Typography>
                      <Box
                        sx={{
                          position: "absolute",
                          bottom: 8,
                          right: 8,
                          bgcolor: "rgba(0, 0, 0, 0.7)",
                          color: "#fff",
                          px: 1,
                          borderRadius: 1,
                          fontSize: "0.75rem",
                        }}
                      >
                        {video.duration}
                      </Box>
                    </Box>
                    <CardContent>
                      <Typography variant="subtitle1" gutterBottom>
                        {video.title}
                      </Typography>
                      <Typography
                        variant="caption"
                        color="textSecondary"
                        display="block"
                      >
                        {video.date} • {video.views} views
                      </Typography>
                      <Button
                        variant="outlined"
                        color="primary"
                        fullWidth
                        sx={{ mt: 2 }}
                        startIcon={<VideoIcon />}
                      >
                        Watch Video
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default KnowledgeBaseScreen;
