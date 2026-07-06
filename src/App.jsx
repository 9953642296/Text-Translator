import Header from "./components/Header";
import Translator from "./components/Translator";

function App() {
  return (
    <div className="min-h-screen bg-linear-to-r from-blue-100 to-indigo-100 flex justify-center items-center p-5">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl p-8">
        <Header />
        <Translator />
      </div>
    </div>
  );
}

export default App;