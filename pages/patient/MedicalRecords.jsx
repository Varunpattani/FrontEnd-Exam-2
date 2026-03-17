import React, { useEffect, useState } from "react";
import {
  Container, Typography, Paper, Tabs, Tab,
  Box, List, ListItem, ListItemText, Divider
} from "@mui/material";
import {api} from "../../services/api";

const MedicalRecords = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [data, setData] = useState({
    prescriptions: [],
    reports: []
  });

  useEffect(() => {
    const loadRecords = async () => {
      try {
        const responses = await Promise.all([
          api.get("/prescriptions/my"),
          api.get("/reports/my")
        ]);

        const prescriptions = responses[0]?.data || [];
        const reports = responses[1]?.data || [];

        setData({
          prescriptions,
          reports
        });
      } catch (e) {
        console.error("failed to load records", e);
      }
    };

    loadRecords();
  }, []);

  const handleTabChange = (e, newVal) => {
    setActiveTab(newVal);
  };

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="700" mb={3}>
        My Medical Records
      </Typography>

      <Paper
        elevation={0}
        sx={{ border: "1px solid #eee", borderRadius: 2 }}
      >
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          variant="fullWidth"
        >
          <Tab label="Prescriptions" />
          <Tab label="Reports" />
        </Tabs>

        <Box p={2}>

          {activeTab === 0 && (
            <List>
              {data.prescriptions.length > 0 ? (
                data.prescriptions.map((item, i) => {
                  const date = item?.appointment?.date || "Recent";

                  return (
                    <React.Fragment key={i}>
                      <ListItem sx={{ py: 2 }}>
                        <ListItemText
                          primary={`Prescription - ${date}`}
                          secondary={item.notes}
                        />
                      </ListItem>
                      <Divider />
                    </React.Fragment>
                  );
                })
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No prescriptions found.
                </Typography>
              )}
            </List>
          )}

          {activeTab === 1 && (
            <List>
              {data.reports.length > 0 ? (
                data.reports.map((item, i) => {
                  const date = item?.appointment?.date || "Recent";
                  const tests = item?.tests || "None";

                  return (
                    <React.Fragment key={i}>
                      <ListItem sx={{ py: 2 }}>
                        <ListItemText
                          primary={`Diagnosis: ${item.diagnosis}`}
                          secondary={`Date: ${date} | Tests: ${tests}`}
                        />
                      </ListItem>
                      <Divider />
                    </React.Fragment>
                  );
                })
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No reports available.
                </Typography>
              )}
            </List>
          )}

        </Box>
      </Paper>
    </Container>
  );
};

export default MedicalRecords;