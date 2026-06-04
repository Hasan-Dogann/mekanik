import Header from "./components/Header";
import Footer from "./components/Footer";
import AppRouter from "./routes/AppRouter";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <Header />
      <AppRouter />
      <Footer />
    </div>
  );
}

export default App;
