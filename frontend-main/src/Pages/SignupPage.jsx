





// import React from 'react';
// import { Routes, Route } from 'react-router-dom';
// import { ProfileProvider } from '../contexts/ProfileContext'; // Adjust path as needed

// // Import all your existing components
// import Signup from '../components/SignupLogin/Signup';
// import SignupUserDetails from '../components/SignupLogin/SignupUserDetails';
// import SignupOtpVerification from '../components/SignupLogin/SignupOtpVerification';
// import SignupRoleForm from '../components/SignupLogin/SignupRoleForm';
// import SignupContentCreationForm from '../components/SignupLogin/SignupContentCreationForm';
// import SignupBusinessDetail from '../components/SignupLogin/SignupBusinessDetail';
// import SignupBusinessDetailForm from '../components/SignupLogin/SignupBusinessDetailForm';
// import SignupMonetizationForm from '../components/SignupLogin/SignupMonetizationForm';
// import SignupSocialIconsForm from '../components/SignupLogin/SignupSocialIconsForm';
// import SignupPricingSelector from '../components/SignupLogin/SignupPricingSelector';
// import SignupImageUpload from '../components/SignupLogin/SignupImageUpload'; // Your updated component
// import SignupImageFinalize from '../components/SignupLogin/SignupImageFinalize';
// import Profile from '../components/SignupLogin/Profile';
// import TemplateSelection from '../components/SignupLogin/TemplateSelection'; // Your updated component

// const SignupPage = () => {
//   return (
//     <ProfileProvider>
//       <Routes>
//         <Route path="" element={<Signup />} />
//         <Route path="signupuserdetail" element={<SignupUserDetails />} />
//         <Route path="signupotpverification" element={<SignupOtpVerification />} />
//         <Route path="signuproleform" element={<SignupRoleForm />} />
//         <Route path="signupcontentcreationform" element={<SignupContentCreationForm />} />
//         <Route path="signupbusinessdetail" element={<SignupBusinessDetail />} />
//         <Route path="signupbusinessdetailform" element={<SignupBusinessDetailForm />} />
//         <Route path="signupmonetizationform" element={<SignupMonetizationForm />} />
//         <Route path="signupsocialiconform" element={<SignupSocialIconsForm />} />
//         <Route path="signuppricingselector" element={<SignupPricingSelector />} />
//         <Route path="signupimageupload" element={<SignupImageUpload />} />
//         <Route path="signupimageFinalize" element={<SignupImageFinalize />} />
//         <Route path="profile" element={<Profile />} />
//         <Route path="templateselection" element={<TemplateSelection />} />
//       </Routes>
//     </ProfileProvider>
//   );
// };

// export default SignupPage;






import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ProfileProvider } from '../contexts/ProfileContext'; // Adjust path as needed

// Import all your existing components
import Signup from '../components/SignupLogin/Signup';
import SignupUserDetails from '../components/SignupLogin/SignupUserDetails';
import SignupOtpVerification from '../components/SignupLogin/SignupOtpVerification';
import SignupRoleForm from '../components/SignupLogin/SignupRoleForm';
import SignupContentCreationForm from '../components/SignupLogin/SignupContentCreationForm';
import SignupBusinessDetails from '../components/SignupLogin/SignupBusinessDetails';
import SignupMonetizationForm from '../components/SignupLogin/SignupMonetizationForm';
import SignupSocialIconsForm from '../components/SignupLogin/SignupSocialIconsForm';
import SignupPricingSelector from '../components/SignupLogin/SignupPricingSelector';
import SignupImageUpload from '../components/SignupLogin/SignupImageUpload';
import SignupImageFinalize from '../components/SignupLogin/SignupImageFinalize';
import Profile from '../components/SignupLogin/Profile';
import TemplateSelection from '../components/SignupLogin/TemplateSelection';

// Import TemplateGallery from components folder
import QuestionFlow from '../components/SignupLogin/QuestionFlow';

const SignupPage = () => {
  return (
    <ProfileProvider>
      <Routes>
        <Route path="" element={<Signup />} />
        <Route path="signupuserdetail" element={<SignupUserDetails />} />
        <Route path="signupotpverification" element={<SignupOtpVerification />} />
        <Route path="signuproleform" element={<SignupRoleForm />} />
        <Route path="signuproleform" element={<SignupRoleForm />} />
        <Route path="question-flow" element={<QuestionFlow />} />
        <Route path="signupcontentcreationform" element={<SignupContentCreationForm />} />
        <Route path="signupbusinessdetails" element={<SignupBusinessDetails />} />
        <Route path="signupmonetizationform" element={<SignupMonetizationForm />} />
        <Route path="signupsocialiconform" element={<SignupSocialIconsForm />} />
        <Route path="signuppricingselector" element={<SignupPricingSelector />} />
        <Route path="signupimageupload" element={<SignupImageUpload />} />
        <Route path="signupimageFinalize" element={<SignupImageFinalize />} />
        <Route path="profile" element={<Profile />} />
        <Route path="templateselection" element={<TemplateSelection />} />
        <Route path="question-flow" element={<QuestionFlow />} />
      </Routes>
    </ProfileProvider>
  );
};

export default SignupPage;