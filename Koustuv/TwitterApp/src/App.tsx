import './App.css'
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import LoginComponent from './Components/LoginComponent';
import { Route, Routes } from 'react-router-dom';
import Dashboard from './Components/Dashboard';
import Register from './Components/Register';
import Upload from './Components/Upload';
import Edit from './Components/Edit';
import CardComp from './Components/cardcomp';
import ProfileComponent from './Components/profilecomponent';
import MessageComp from './Components/messagecomp';
import SideBar from './Components/SideBar';
import Friendcomp from './Components/friendscomp';
import Technology from './Components/technology';
// import ChatComponent from './Components/chatcomp';
import { Container, Row, Col } from 'react-bootstrap';
import Sports from './Components/sports';
import Entertainment from './Components/entertainment';
import EntertainmentH from './Components/EntertainmentH';


function App() {


  return (
    <>
    <SideBar/>
    <Container fluid>
        <Row>
          <Col xs={3}> {/* Adjust the width of the sidebar */}
            {/* Keep the Sidebar component here */}
          </Col>
          <Col xs={8}> {/* Adjust the width of the main content */}
            <Routes>
              <Route path="/" element={<LoginComponent />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/register" element={<Register />} />
              <Route path="/upload" element={<Upload />} />
              <Route path="/edit" element={<Edit />} />
              <Route path="/news" element={<CardComp />} />
              <Route path="/profile" element={<ProfileComponent />} />
              <Route path="/message" element={<MessageComp />} />
              {/* <Route path="/chat" element={<ChatComponent />} /> */}
              <Route path="/friends" element= {<Friendcomp />} />
              <Route path="/tech" element={<Technology />} />
              <Route path="/sport" element={<Sports />} />
              <Route path="/entertain" element={<Entertainment />} />
              <Route path="/entertainh" element={<EntertainmentH />} />
            </Routes>
          </Col>
        </Row>
      </Container>
      
    </>
  )
}

export default App
