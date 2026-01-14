import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { messageRoute } from '../utils/AppConstants';
import './messagecom.css';
import { MDBContainer, MDBRow, MDBCol, MDBCard, MDBCardHeader, MDBCardBody, MDBIcon, MDBTextArea } from 'mdb-react-ui-kit';

interface User {
    id: number;
    name: string;
    pass: string;
}

interface Message {
    id: number;
    text: string;
    userId: number; // Represents the logged-in user
    recipientId: number; // Represents the selected recipient
}

const MessageComp = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [selectedUser, setSelectedUser] = useState<number | null>(null);
    const [receivedMessages, setReceivedMessages] = useState<Message[]>([]);
    const { register, handleSubmit } = useForm();
    const loggedInUserId: string | null = localStorage.getItem('ID');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await fetch('http://localhost:9090/user', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            if (response.ok) {
                const data = await response.json();
                setUsers(data);
            } else {
                console.error('Error fetching users:', response.statusText);
            }
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    };

    useEffect(() => {
        if (selectedUser !== null) {
            fetchReceivedMessages(selectedUser);
        }
    }, [selectedUser]);

    const fetchReceivedMessages = async (userId: number) => {
        try {
            const response = await fetch(`${messageRoute}/${userId}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            if (response.ok) {
                const data = await response.json();
                setReceivedMessages(data);
            } else {
                console.error('Error fetching received messages:', response.statusText);
            }
        } catch (error) {
            console.error('Error fetching received messages:', error);
        }
    };

    const sendMessage = async (data: Record<string, any>) => {
        try {
            const newData = JSON.stringify({ ...data, userId: localStorage.getItem('ID'), recipientId: selectedUser });
            const response = await fetch(messageRoute, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: newData,
            });
            if (response.ok) {
                console.log('Message sent successfully');
            }
        } catch (error) {
            console.error('Error sending message:', error);
        }
    };

    return (
        
        <div className="feed__header" style={{ width: "75%" ,position:"relative"}}>
        <h2>Discord</h2>
        <MDBContainer className="py-5" style={{ marginTop: "50px", overflowY: "auto" }}>
            <MDBRow style={{ width: "50%", marginBottom: "20px" }}>
                <MDBCol>
                    <form onSubmit={handleSubmit(sendMessage)}>
                        <select
                            {...register('recipientId')}
                            onChange={(e) => setSelectedUser(Number(e.target.value))}
                            style={{ width: '100%', height: '50px' }}
                        >
                            {users.map((user) => (
                                <option key={user.id} value={user.id}>
                                    {user.name}
                                </option>
                            ))}
                        </select>
                    </form>
                </MDBCol>
            </MDBRow>
            <MDBRow style={{ width: "50%", marginBottom: "20px" }}>
                <MDBCol>
                    <div className="message-box sender">
                        <form onSubmit={handleSubmit(sendMessage)} style={{ display: "flex", flexDirection: "column" }}>
                            <input type="text" {...register('text')} placeholder="Enter message" style={{ width: '100%', height: '50px', marginTop: '10px' }} />
                            <button type="submit" style={{ width: '100%', height: '50px', marginTop: '10px' }}>Send</button>
                        </form>
                    </div>
                </MDBCol>
            </MDBRow>
        </MDBContainer>
        <MDBContainer className="py-6">
            <MDBRow className="d-flex justify-content-center" >
                <MDBCol md="10" lg="15" xl="4">
                    <MDBCard id="chat1" style={{ borderRadius: "15px", height: "auto", marginTop: "-400px", width: "400px", marginLeft: "200px", overflowY: "scroll" }}>
                        <MDBCardHeader
                            className="d-flex justify-content-between align-items-center p-3 bg-info text-white border-bottom-0"
                            style={{
                                borderTopLeftRadius: "15px",
                                borderTopRightRadius: "15px",
                                backgroundColor:"#377dac",
                                // overflowY:"scroll"
                            }}
                        >
                            <MDBIcon fas icon="angle-left"  style={{position:"relative",left:10,backgroundColor:"#377dac"}}/>
                            <p className="mb-1 fw-bold" style={{ color: '#377dac' }}>Live chat</p>
                            <MDBIcon fas icon="times" />
                        </MDBCardHeader>
                        <MDBCardBody>
                            <div className="message-container">
                                <div className="message-box receiver" style={{ flex: 2 }}>
                                    <h3 style={{ color: '#377dac' }}>Received Messages</h3>
                                    <ul style={{ listStyleType: 'none', overflowY: "auto" }}>
                                        {receivedMessages.map((message) => (
                                            <li key={message.id} style={{ color: 'black', marginBottom: '10px' }}>
                                                {message.text}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </MDBCardBody>
                    </MDBCard>
                </MDBCol>
            </MDBRow>
        </MDBContainer>
    </div>
    
    );
};

export default MessageComp;
