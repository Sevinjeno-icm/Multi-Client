import { getClientConfig } from "@/core/config/clientLoader";
import { checkFeature } from "@/features/featureFlags/FeatureEngine";
import BrandLogo from "@/shared/components/BranderLogo";

import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
} from "@mui/material";

export default async function Home() {

  const config = await getClientConfig();

  const tradingEnabled = checkFeature("trading");

  return (
    <>
      {/* Navbar */}
      <AppBar position="static">
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <BrandLogo />

          <Box>
            <Button color="inherit">Home</Button>
            <Button color="inherit">Features</Button>
            <Button color="inherit">Contact</Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ mt: 6 }}>
        
        {/* Hero Section */}
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            Multi Client Platform
          </Typography>

          <Typography variant="h6" color="text.secondary">
            Dynamic configuration driven SaaS architecture
          </Typography>

          <Box sx={{ mt: 3 }}>
            <Button variant="contained" size="large">
              Get Started
            </Button>
          </Box>
        </Box>

        {/* Client Info Cards */}
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Card>
              <CardContent>
                <Typography variant="h6">Client Name</Typography>
                <Typography color="text.secondary">
                  {config.name}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card>
              <CardContent>
                <Typography variant="h6">API Endpoint</Typography>
                <Typography color="text.secondary">
                  {config.apiBaseUrl}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card>
              <CardContent>
                <Typography variant="h6">Primary Theme Color</Typography>
                <Typography color="text.secondary">
                  {config.theme.primary}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Feature Section */}
        <Box sx={{ mt: 8 }}>
          <Typography variant="h4" gutterBottom>
            Features
          </Typography>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Card>
                <CardContent>
                  <Typography variant="h6">Trading Feature</Typography>

                  <Typography color="text.secondary">
                    {config.features.trading
                      ? "Trading enabled for this client"
                      : "Trading disabled"}
                  </Typography>

                  {await tradingEnabled && (
                    <Box sx={{ mt: 2 }}>
                      <Button variant="contained">
                        Trade Now
                      </Button>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Card>
                <CardContent>
                  <Typography variant="h6">Platform Info</Typography>

                  <Typography color="text.secondary">
                    This page dynamically loads branding, theme,
                    and feature flags based on the selected client
                    configuration.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>

      </Container>
    </>
  );
}