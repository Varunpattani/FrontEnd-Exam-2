import React, { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  Box, Drawer, AppBar, Toolbar, List, Typography, Divider,
  IconButton, ListItem, ListItemButton, ListItemIcon, ListItemText, Chip // forgot earlier, adding here
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";
import GridViewIcon from "@mui/icons-material/GridView";
import EventNoteIcon from "@mui/icons-material/EventNote";
import PeopleIcon from "@mui/icons-material/People";
import AssignmentIcon from "@mui/icons-material/Assignment";
import HistoryIcon from "@mui/icons-material/History";

import { useAuth } from "../context/AuthProvider";

// sidebar width (might tweak later if UI feels cramped)
const drawerWidth = 240;

const Layout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const { user, logoutAuth } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // toggle drawer for mobile
  const handleDrawerToggle = () => {
    // using old value instead of functional update (works fine though)
    setMobileOpen(!mobileOpen);
  };

  const onLogout = () => {
    // clearing everything for now... maybe too aggressive?
    localStorage.clear();

    logoutAuth();

    // redirect to login page
    navigate("/login");
  };

  // deciding what menu to show based on role
  const getMenuItems = () => {
    let roleName = user?.role?.toLowerCase(); // sometimes role comes undefined

    const menuConfig = {
      admin: [
        { text: "Clinic Overview", icon: <GridViewIcon />, path: "/admin" }
      ],
      doctor: [
        { text: "Today's Queue", icon: <EventNoteIcon />, path: "/doctor" }
      ],
      receptionist: [
        { text: "Live Queue", icon: <AssignmentIcon />, path: "/receptionist" }
      ],
      patient: [
        { text: "My Appointments", icon: <HistoryIcon />, path: "/patient" }
      ]
    };

    // fallback empty array just in case
    return menuConfig[roleName] ? menuConfig[roleName] : [];
  };

  const menuItems = getMenuItems(); // could memoize later if needed

  // rendering sidebar content separately (helps readability... kinda)
  const drawerContent = (
    <Box>
      <Toolbar>
        <Typography variant="h6" fontWeight="700" color="primary">
          ClinicFlow
        </Typography>
      </Toolbar>

      <Divider />

      <List sx={{ px: 1 }}>
        {menuItems.map((item, index) => {
          const isActive = location.pathname === item.path;

          return (
            <ListItem
              key={item.text + index} // adding index just to be safe
              disablePadding
              sx={{ mb: 0.5 }}
            >
              <ListItemButton
                selected={isActive}
                onClick={() => {
                  navigate(item.path);
                  setMobileOpen(false); // close drawer after click (mobile UX)
                }}
                sx={{
                  borderRadius: 2,
                  "&.Mui-selected": {
                    bgcolor: "primary.light",
                    color: "primary.main",
                    "& .MuiListItemIcon-root": {
                      color: "primary.main"
                    }
                  }
                }}
              >
                {/* icon */}
                <ListItemIcon sx={{ minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>

                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{
                    fontSize: "0.9rem",
                    fontWeight: isActive ? 600 : 400
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Divider sx={{ my: 1 }} />

      {/* logout section */}
      <List sx={{ px: 1 }}>
        <ListItem disablePadding>
          <ListItemButton onClick={onLogout} sx={{ borderRadius: 2 }}>
            <ListItemIcon sx={{ minWidth: 40 }}>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText
              primary="Logout"
              primaryTypographyProps={{ fontSize: "0.9rem" }}
            />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", bgcolor: "#fbfbfb", minHeight: "100vh" }}>
      
      {/* top app bar */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          bgcolor: "white",
          color: "text.primary",
          borderBottom: "1px solid #eee"
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>

          {/* showing user name */}
          <Typography variant="body1" fontWeight="600" sx={{ flexGrow: 1 }}>
            {user?.name || "User"} {/* fallback just in case */}
          </Typography>

          {/* role badge */}
          <Chip
            label={user?.role}
            size="small"
            sx={{ textTransform: "capitalize" }}
          />
        </Toolbar>
      </AppBar>

      {/* sidebar */}
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        {/* mobile drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }} // improves mobile performance
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              borderRight: "1px solid #eee"
            }
          }}
        >
          {drawerContent}
        </Drawer>

        {/* desktop drawer */}
        <Drawer
          variant="permanent"
          open
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              borderRight: "1px solid #eee"
            }
          }}
        >
          {drawerContent}
        </Drawer>
      </Box>

      {/* main content area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` }
        }}
      >
        <Toolbar /> {/* spacing for appbar */}
        <Outlet />
      </Box>
    </Box>
  );
};

export default Layout;