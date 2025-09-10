import { createSlice } from '@reduxjs/toolkit';
import { nanoid } from 'nanoid';

const initialState = {
  searchText: '',
  categories: [
    {
      id: 'cat1',
      name: 'CSPM Executive Dashboard',
      widgets: [
        { id: 'w1', name: 'Cloud Accounts', text: 'Sample widget text 1' },
        { id: 'w2', name: 'Risk Assessment', text: 'Sample widget text 2' },
      ],
    },
    {
      id: 'cat2',
      name: 'CWPP Dashboard',
      widgets: [],
    },
  ],
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    addWidget: {
      reducer(state, action) {
        const { categoryId, widget } = action.payload;
        const category = state.categories.find((c) => c.id === categoryId);
        if (category) {
          category.widgets.push(widget);
        }
      },
      prepare(categoryId, name, text) {
        return { payload: { categoryId, widget: { id: nanoid(), name, text } } };
      },
    },
    removeWidget(state, action) {
      const { categoryId, widgetId } = action.payload;
      const category = state.categories.find((c) => c.id === categoryId);
      if (category) {
        category.widgets = category.widgets.filter((w) => w.id !== widgetId);
      }
    },
    setSearchText(state, action) {
      state.searchText = action.payload;
    },
  },
});

export const { addWidget, removeWidget, setSearchText } = dashboardSlice.actions;
export default dashboardSlice.reducer;
