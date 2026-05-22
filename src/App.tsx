import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { CourseApplyForm } from '@/pages/apply';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <h1 style={{ textAlign: 'center', fontSize: 22, margin: '24px 0' }}>
        수강 신청 (안티 패턴 예시)
      </h1>
      <CourseApplyForm />
    </QueryClientProvider>
  );
}

export default App;
