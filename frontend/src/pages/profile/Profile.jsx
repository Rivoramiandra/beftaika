import { useNavigate } from "react-router-dom";

import ProfileHeader from "../../components/profile/ProfileHeader";
import PersonalInfo from "../../components/profile/PersonalInfo";
import SkillsSection from "../../components/profile/SkillsSection";
import EducationSection from "../../components/profile/EducationSection";
import ExperienceSection from "../../components/profile/ExperienceSection";
import CertificateSection from "../../components/profile/CertificateSection";
import ProjectSection from "../../components/profile/ProjectSection";

function Profile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Plus tard :
    // localStorage.removeItem("token");
    // sessionStorage.clear();

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-50">

      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Barre supérieure */}
        <div className="flex justify-end mb-6">

          <button
            onClick={handleLogout}
            className="
              bg-red-500
              hover:bg-red-600
              text-white
              px-5
              py-3
              rounded-xl
              font-medium
              transition
            "
          >
            Déconnexion
          </button>

        </div>

        <ProfileHeader />


        <div className="mt-8">
          <PersonalInfo />
        </div>

        <div className="mt-8">
          <EducationSection />
        </div>

        <div className="mt-8">
          <ExperienceSection />
        </div>

        <div className="mt-8">
          <CertificateSection />
        </div>

        <div className="mt-8">
          <ProjectSection />
        </div>

      </div>

    </div>
  );
}

export default Profile;