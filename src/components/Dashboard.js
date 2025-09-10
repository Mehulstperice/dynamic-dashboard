import React, { useState } from 'react';
import { Box, Grid, Typography, Paper, Button, TextField, IconButton } from '@mui/material';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import CloseIcon from '@mui/icons-material/Close';

const COLORS = ['#1976d2', '#fbc02d', '#9e9e9e', '#388e3c', '#d32f2f'];

const initialCategories = [
  {
    id: 'cat1',
    name: 'CSPM Executive Dashboard',
    widgets: [
      { id: 'w1', name: 'Cloud Accounts', text: 'Sample widget text 1', chart: 'pie' },
      { id: 'w2', name: 'Risk Assessment', text: 'Sample widget text 2', chart: 'pie' }
    ],
    chartData: [
      [
        { name: 'Connected', value: 2 },
        { name: 'Not Connected', value: 2 }
      ],
      [
        { name: 'Failed', value: 1689 },
        { name: 'Warning', value: 681 },
        { name: 'Not Available', value: 36 },
        { name: 'Passed', value: 7253 }
      ]
    ]
  },
  {
    id: 'cat2',
    name: 'CWPP Dashboard',
    widgets: [],
    chartData: []
  }
];

function Dashboard({ searchText }) {
  const [categories, setCategories] = useState(initialCategories);
  const [addOpen, setAddOpen] = useState({});
  const [form, setForm] = useState({ name: '', text: '' });

  const handleShowForm = (catId) => {
    setAddOpen(prev => ({ ...prev, [catId]: true }));
    setForm({ name: '', text: '' });
  };

  const handleCancel = (catId) => {
    setAddOpen(prev => ({ ...prev, [catId]: false }));
    setForm({ name: '', text: '' });
  };

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (catId) => {
    if (!form.name.trim() || !form.text.trim()) return;
    setCategories(prev =>
      prev.map(c =>
        c.id === catId
          ? {
              ...c,
              widgets: [
                ...c.widgets,
                { id: String(Date.now()), name: form.name, text: form.text }
              ]
            }
          : c
      )
    );
    setAddOpen(prev => ({ ...prev, [catId]: false }));
    setForm({ name: '', text: '' });
  };

  const handleRemoveWidget = (catId, widgetId) => {
    setCategories(prev =>
      prev.map(c =>
        c.id === catId
          ? { ...c, widgets: c.widgets.filter(w => w.id !== widgetId) }
          : c
      )
    );
  };

  const filterWidgets = (widgets) => {
    if (!searchText) return widgets;
    return widgets.filter(
      w =>
        w.name.toLowerCase().includes(searchText.toLowerCase()) ||
        w.text.toLowerCase().includes(searchText.toLowerCase())
    );
  };

  const renderWidgetCard = (widget, idx, cat) => (
    <Grid item key={widget.id} xs={12} md={4}>
      <Paper sx={{ minHeight: 200, p: 2, position: 'relative' }}>
        <IconButton
          size="small"
          aria-label="remove widget"
          sx={{ position: 'absolute', top: 8, right: 8 }}
          onClick={() => handleRemoveWidget(cat.id, widget.id)}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
        <Typography variant="subtitle1" fontWeight="bold">{widget.name}</Typography>
        {cat.chartData[idx] && (
          <ResponsiveContainer width="100%" height={100}>
            <PieChart>
              <Pie
                data={cat.chartData[idx]}
                cx="50%"
                cy="50%"
                outerRadius={35}
                label
                dataKey="value"
              >
                {cat.chartData[idx].map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        )}
        <Typography variant="body2" sx={{ mt: 2 }}>{widget.text}</Typography>
      </Paper>
    </Grid>
  );

  const renderAddCard = (cat) => (
    <Grid item xs={12} md={4}>
      <Paper 
        sx={{
          minHeight: 200,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: 'column',
          boxShadow: 6,
          borderRadius: 3,
          border: '2px dashed #90caf9',
          background: '#f8fbff'
        }}
      >
        {addOpen[cat.id] ? (
          <Box sx={{ width: "100%", px: 2 }}>
            <TextField
              name="name"
              label="Widget Name"
              fullWidth
              sx={{ mb: 1 }}
              value={form.name}
              onChange={handleChange}
            />
            <TextField
              name="text"
              label="Widget Text"
              fullWidth
              multiline
              sx={{ mb: 1 }}
              value={form.text}
              onChange={handleChange}
            />
            <Box sx={{ display: "flex", gap: 1 }}>
              <Button variant="contained" size="small" onClick={() => handleSubmit(cat.id)}>
                Add
              </Button>
              <Button variant="outlined" size="small" onClick={() => handleCancel(cat.id)}>
                Cancel
              </Button>
            </Box>
          </Box>
        ) : (
          <Button variant="outlined" size="large" sx={{ fontWeight: 'bold' }} onClick={() => handleShowForm(cat.id)}>
            + Add Widget
          </Button>
        )}
      </Paper>
    </Grid>
  );

  return (
    <Box sx={{ p: 4, background: "#f4f6f8", minHeight: "80vh" }}>
      {categories.map(cat => (
        <Box key={cat.id} sx={{ mb: 5 }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>{cat.name}</Typography>
          <Grid container spacing={3}>
            {filterWidgets(cat.widgets).map((widget, idx) => renderWidgetCard(widget, idx, cat))}
            {renderAddCard(cat)}
          </Grid>
        </Box>
      ))}
    </Box>
  );
}

export default Dashboard;
