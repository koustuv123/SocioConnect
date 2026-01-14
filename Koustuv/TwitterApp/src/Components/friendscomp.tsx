import { useState, useEffect } from "react";
import CardComponent2 from './CardComponent2';
import './singlecard.css';

interface User {
  id: number;
  name: string;
  pass: string;
}

const Friendcomp = () => {
  const [users, setUsers] = useState<User[]>([]);
  const currentUserId = localStorage.getItem('ID'); // Retrieve the logged-in user ID from local storage

  useEffect(() => {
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

    fetchUsers();
  }, []);

  const handleFriendClick = async (user2Id: number) => {
    if (!currentUserId) {
      console.error('No logged-in user ID found in local storage');
      return;
    }

    try {
      const response = await fetch(`http://localhost:9090/friends?user1=${currentUserId}&user2=${user2Id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (response.ok) {
        console.log('Friend request sent successfully');
      } else {
        console.error('Error sending friend request:', response.statusText);
      }
    } catch (error) {
      console.error('Error sending friend request:', error);
    }
  };

  return (
    <div className="outerbox" style={{height:"20"}}>
      <div className="feed__header">
        <h2>Friends</h2>
      </div>
      <div className="cards" style={{height:"20"}}>
        {users.length > 0 ? (
          users.map(user => (
            <div key={user.id} className="singlecard cardssss" style={{height:"20"}}> 
              <CardComponent2
                title={user.name}
                text=""
                captiontext="Follow"
                buttonproperty="btn btn-primary"
                image="https://cdn-icons-png.flaticon.com/512/1077/1077114.png"
                onClick={() => handleFriendClick(user.id)} 
              />
            </div>
          ))
        ) : (
          <p>No users found</p>
        )}
      </div>
    </div>
  );
};

export default Friendcomp;
