import { BrowserRouter, Route, Routes } from 'react-router';
import Timer from './pages/Timer/index';
import Sessions from './pages/Sessions';

const App = () => (
  <div className="p-4">
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Timer />} />
        <Route path="/sessions" element={<Sessions />} />
      </Routes>
    </BrowserRouter>
  </div>
);

export default App;
