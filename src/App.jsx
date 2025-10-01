import WelcomeSection from './components/WelcomeSection';
import LoginForm from './components/LoginForm';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-5xl w-full grid grid-cols-1 md:grid-cols-2">
        <WelcomeSection />
        <LoginForm />
      </div>
    </div>
  );
}

export default App;