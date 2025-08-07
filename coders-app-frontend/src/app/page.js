import Navbar from '../components/layout/Navbar';
import ChallengesList from '../components/layout/ChallengesList';

export default function Dashboard() {
  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto mt-8">
        <ChallengesList />
      </main>
    </>
  );
}
