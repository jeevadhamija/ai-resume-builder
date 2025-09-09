import ResumeHistory from "../components/ResumeHistory";
import useAuthStore from "../store/authStore";

const ResumeHistoryPage = () => {
  const token = useAuthStore((state) => state.token);

  return (
    <div className="container mx-auto p-4">
      <ResumeHistory token={token} />
    </div>
  );
};

export default ResumeHistoryPage;
