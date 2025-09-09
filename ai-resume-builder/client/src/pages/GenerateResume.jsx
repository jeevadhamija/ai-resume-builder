import ResumeForm from "../components/ResumeForm";
import useAuthStore from "../store/authStore";

const GenerateResume = () => {
  const token = useAuthStore((state) => state.token);

  return (
    <div className="container mx-auto p-4">
      <ResumeForm token={token} />
    </div>
  );
};

export default GenerateResume;
