import { BrowserRouter, Route, Routes } from 'react-router';
import Header from './components/Header/index';
import Timer from './pages/Timer/index';
import Sessions from './pages/Sessions';

const App = () => (
  <div>
    <Header />
    <div className="p-4">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Timer />} />
          <Route path="/sessions" element={<Sessions />} />
        </Routes>
      </BrowserRouter>
    </div>
  </div>
);

export default App;
