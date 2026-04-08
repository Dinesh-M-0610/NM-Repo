import { useStore } from './store/useStore';
import { Sidebar } from './components/Sidebar';
import { ToastContainer } from './components/Toast';
import { Dashboard } from './pages/Dashboard';
import { Products } from './pages/Products';
import { Orders } from './pages/Orders';
import { Replenishments } from './pages/Replenishments';

function App() {
  const { activePage } = useStore();

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard />;
      case 'products':
        return <Products />;
      case 'orders':
        return <Orders />;
      case 'replenishments':
        return <Replenishments />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <main className="ml-60 p-8 max-w-6xl">
        {renderPage()}
      </main>
      <ToastContainer />
    </div>
  );
}

export default App;