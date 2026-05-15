import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RecommendList } from '@/pages/recommend';

const queryClient = new QueryClient();

const mockItems = [
  { _id: '1', description: '<p>아이템 A</p>', likes: 0 },
  { _id: '2', description: '<p>아이템 B</p>', likes: 0 },
  { _id: '3', description: '<p>아이템 C</p>', likes: 0 },
];

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <h1>Recommend (안티 패턴 예시)</h1>
      <RecommendList items={mockItems} />
    </QueryClientProvider>
  );
}

export default App;
