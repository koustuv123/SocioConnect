// import React, { useState, useEffect, useRef } from 'react';
// import SockJS from 'sockjs-client';
// import Stomp from 'stompjs';
// import './chatcom.css'
// import { Button, List, TextField, Typography } from '@mui/material';


// const ChatComponent: React.FC = () => {
//     const [username, setUsername] = useState<string>('');
//     const [connected, setConnected] = useState<boolean>(false);
//     const [stompClient,setStompClient]=useState(null);
//     const [messages, setMessages] = useState([]);
//     const [message,setMessage]=useState('');
//     const [nickname,setnickname]=useState('');
//     // const messageRef = useRef<HTMLInputElement>(null);
//     // const socketRef = useRef<WebSocket | null>(null);

//     useEffect(() => {
//         const socket = new SockJS('http://localhost:9090/websocket');
//         const client= Stomp.over(socket);
//         // socketRef.current = socket;


//         client.connect({},()=>{
//             client.subscribe('/topic/messages',(message)=>{
//                 const receivedMessage=JSON.parse(message.body);
//                 setMessages((prevMessage)=>[...prevMessage,receivedMessage]);
//             });
//         });

//         setStompClient(client);

//         return ()=>{
//             client.disconnect();
//         }

    
//     }, []);


//     const handleNicknameChange=(e)=>{
//         setnickname(e.target.value);
//     }

//     const handleMessageChange=(e)=>{
//         setMessage(e.target.value);
//     }

//     const sendMessage=()=>{
//         if(message.trim()){
//             const chatMessage ={
//                 nickname,
//                 content: message
//             };



//             stompClient.send('/app/chat/send',{},JSON.stringify(chatMessage));
//             sendMessage('');
//         }
//     }
//     return (
//         <div>
//             <List>
//                 {messages.map((msg,index)=>{
//                     <ListItem key={index}>
//                         <ListItemText 
//                         primary ={
//                             <Typography variant="subtitle1"  gutterBottom>{msg.nickname}</Typography>
//                         }
//                         secondary={msg.content}
                        
//                         />
//                     </ListItem>
//                 })}
//             </List>

// <div style={{display:"flex",  alignItems:"center"}}>
// <TextField id="standard-basic" label="message" variant="standard" value={message}/>
// <Button variant="contained" onClick={sendMessage} disabled={!message.trim()}>Send</Button>
// </div>



//         </div>
//     );
// };

// export default ChatComponent;

























// // import React, { useState, useEffect } from 'react';
// // import SockJS from 'sockjs-client';
// // import Stomp from 'stompjs';

// // interface Message {
// //   sender: string;
// //   content: string;
// //   type: string;
// // }

// // const colors = [
// //   '#2196F3', '#32c787', '#00BCD4', '#ff5652',
// //   '#ffc107', '#ff85af', '#FF9800', '#39bbb0'
// // ];

// // const ChatApp: React.FC = () => {
// //   const [username, setUsername] = useState<string>('');
// //   const [message, setMessage] = useState<string>('');
// //   const [stompClient, setStompClient] = useState<any>(null);
// //   const [messages, setMessages] = useState<Message[]>([]);
// //   const [connecting, setConnecting] = useState<boolean>(true);

// //   useEffect(() => {
// //     const socket = new SockJS('/websocket');
// //     const client = Stomp.over(socket);

// //     client.connect({}, () => {
// //       setStompClient(client);
// //       setConnecting(false);
// //     }, () => {
// //       console.error('Could not connect to WebSocket!');
// //     });

// //     return () => {
// //       if (client !== null) {
// //         client.disconnect(()=>{});
// //       }
// //     };
// //   }, []);

// //   const connect = (event: React.FormEvent) => {
// //     event.preventDefault();
// //     if (username.trim()) {
// //       setUsername(username.trim());
// //       const socket = new SockJS('/websocket');
// //       const client = Stomp.over(socket);

// //       client.connect({}, () => {
// //         setStompClient(client);
// //         setConnecting(false);
// //         client.subscribe('/topic/public', onMessageReceived);
// //         client.send("/app/chat.register", {}, JSON.stringify({ sender: username, type: 'JOIN' }));
// //       }, () => {
// //         console.error('Could not connect to WebSocket!');
// //       });
// //     }
// //   };

// //   const onMessageReceived = (payload: any) => {
// //     const message: Message = JSON.parse(payload.body);
// //     setMessages([...messages, message]);
// //   };

// //   const send = (event: React.FormEvent) => {
// //     event.preventDefault();
// //     if (message.trim() && stompClient) {
// //       const chatMessage: Message = {
// //         sender: username,
// //         content: message.trim(),
// //         type: 'CHAT'
// //       };
// //       stompClient.send("/app/chat.send", {}, JSON.stringify(chatMessage));
// //       setMessage('');
// //     }
// //   };

// //   const getAvatarColor = (messageSender: string): string => {
// //     let hash = 0;
// //     for (let i = 0; i < messageSender.length; i++) {
// //       hash = 31 * hash + messageSender.charCodeAt(i);
// //     }
// //     const index = Math.abs(hash % colors.length);
// //     return colors[index];
// //   };

// //   return (
// //     <div>
// //       {connecting && <div className="connecting">Connecting...</div>}
// //       {!username && (
// //         <form id="usernameForm" onSubmit={connect}>
// //           <input
// //             type="text"
// //             id="name"
// //             value={username}
// //             onChange={(e) => setUsername(e.target.value)}
// //             placeholder="Enter your username"
// //           />
// //           <button type="submit">Connect</button>
// //         </form>
// //       )}
// //       {username && (
// //         <div id="chat-page">
// //           <ul id="messageArea">
// //             {messages.map((msg, index) => (
// //               <li key={index} className={msg.type === 'JOIN' || msg.type === 'LEAVE' ? 'event-message' : 'chat-message'}>
// //                 {msg.type !== 'JOIN' && msg.type !== 'LEAVE' && (
// //                   <i style={{ backgroundColor: getAvatarColor(msg.sender) }}>{msg.sender[0]}</i>
// //                 )}
// //                 <span>{msg.sender}</span>
// //                 <p>{msg.content}</p>
// //               </li>
// //             ))}
// //           </ul>
// //           <form id="messageForm" onSubmit={send}>
// //             <input
// //               type="text"
// //               id="message"
// //               value={message}
// //               onChange={(e) => setMessage(e.target.value)}
// //               placeholder="Type your message..."
// //             />
// //             <button type="submit">Send</button>
// //           </form>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default ChatApp;




