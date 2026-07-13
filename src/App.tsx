import { BrowserRouter, Route, Routes } from 'react-router';
import Header from './components/Header/index';
import Sidebar from './components/Sidebar';
import Timer from './pages/Timer/index';
import Sessions from './pages/Sessions';

const App = () => (
  <BrowserRouter>
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="min-h-screen md:pl-64">
        <Header />
        <main className="mx-auto w-full max-w-6xl p-4 md:p-8">
          <Routes>
            <Route path="/" element={<Timer />} />
            <Route path="/sessions" element={<Sessions />} />
          </Routes>
        </main>
      </div>
    </div>
  </BrowserRouter>
);

export default App;
