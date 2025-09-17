// Screen imports

import AddDisciplineActivityScreen from '../screen/DC_Screens/AddDisciplineActivityScreen';
import DCHome from '../screen/DC_Screens/DCHome';
import DiciplineComplaints from '../screen/DC_Screens/DiciplineComplaints';
import ComplaintDetailsScreen from '../screen/DC_Screens/ViewComplaintScreen';;
import HomePage from '../screen/home';

import CourseDetails from '../screen/course_details/CourseDetails'
import MyCourses from '../screen/my_courses/MyCourses';
// Routes configuration
const routes = [
  {
    name: 'Home',
    compound: HomePage,
    title: 'Home',
    header: true,
    primaryHeader: true,
  }, 
  {
    name: 'Home2',
    compound:DCHome,
    title: 'Home Page',
    header: true,
    primaryHeader: true,
  },
  {
    name:"DiciplineComplaints",
    compound:DiciplineComplaints,
    title:"Dicipline Complaints",
    header:true,
    primaryHeader:true,
  },
  {
    name: "AddDisciplineActivity",
    compound: AddDisciplineActivityScreen,
    title: "Add Discipline Activity",
    header: true,
    primaryHeader: true,
  },
  {
    name: "ComplaintDetails",
    compound:ComplaintDetailsScreen,
    title: "Complaint Details",
    header: true,
    primaryHeader: true,
  },
  {
    name: "CourseDetails",
    compound: CourseDetails,
    title: "Course Details",
    header: true,
    primaryHeader: true,
  },
  {
    name: "MyCourses",
    compound: MyCourses,
    title: "My Courses",
    header: true,
    primaryHeader: true,
  },




];

export default routes;
