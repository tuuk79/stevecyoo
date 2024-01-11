import React from 'react';
import './App.css';
import { Box, Tabs, Tab, Paper, Badge } from '@mui/material';
import Typography from '@mui/material/Typography';
import CircleIcon from '@mui/icons-material/Circle';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role='tabpanel'
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

function ContactForm() {
  return <>my contact form</>;
}

export function App() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <>
      <Box display='flex'>
        <Box m='auto'>
          <img src='profile.png' alt='profile' style={{ width: 300 }} />
        </Box>
      </Box>
      <Box display='flex'>
        <Box m='auto'>
          <Box sx={{ typography: 'h1' }}>Entrepreneur & Engineer</Box>
        </Box>
      </Box>
      <Box display='flex'>
        <Box m='auto'>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label='basic tabs example'
          >
            <Tab label='My Journey' {...a11yProps(0)} />
            <Tab label='My Goal' {...a11yProps(1)} />
            <Tab label='My Work' {...a11yProps(2)} />
            <Tab label='Contact Me' {...a11yProps(3)} />
          </Tabs>
        </Box>
      </Box>
      <Box display='flex'>
        <Box m='auto'>
          <CustomTabPanel value={value} index={0}>
            I started in business operations after undergrad. Then, with no
            programming experience, I created a software application that
            automated a weekly operations report. This automated report saved 2
            days of work for an analyst. It was at that moment I realized I
            could have a career in software development.
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            My mission is to help people understand the
          </CustomTabPanel>
          <CustomTabPanel value={value} index={2}>
            My Work
          </CustomTabPanel>
          <CustomTabPanel value={value} index={3}>
            <ContactForm />
          </CustomTabPanel>
        </Box>
      </Box>
    </>
  );
}

export default App;
