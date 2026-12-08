import type { ReactNode } from "react";
import { AppBar, Toolbar, Container, Box, Typography } from "@mui/material";

interface PageLayoutProps {
  title: string;
  children: ReactNode;
  imageUrl: string;
  
}

function PageLayout({ title, children, imageUrl }: PageLayoutProps) {
  return (
    <>
    <AppBar position="static">
      <Toolbar>
        <Box component="img" src={imageUrl} alt="MiamMiam" sx={{height: 40, mr: 2}}/>
        <Typography variant="h6" component="h1">{title}</Typography>
      </Toolbar>
    </AppBar>
    <Container maxWidth="lg" component="main" sx={{py : 4}}>{children}</Container>
    <Box>
      <Typography variant="body2" color="text.secondary">
        © 2026 MiamMiam — Projet du cours BINV2150-A
      </Typography>
    </Box>
    </>
  );
}

export default PageLayout;
