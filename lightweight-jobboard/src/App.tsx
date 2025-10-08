import './App.css'
import Header from './components/UI/Header/Header';
import Footer from './components/UI/Footer/Footer';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <div className="layout">
      <Header />
      <main className="main">
          <AppRoutes />
      </main>
      <Footer />
    </div>
  );
}

