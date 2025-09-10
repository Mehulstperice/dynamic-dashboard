import React, { useState } from 'react';
import Taskbar from './components/Taskbar';
import Dashboard from './components/Dashboard';

function App() {
  const [searchText, setSearchText] = useState('');

  return (
    <>
      <Taskbar searchText={searchText} setSearchText={setSearchText} />
      <Dashboard searchText={searchText} />
    </>
  );
}

export default App;
