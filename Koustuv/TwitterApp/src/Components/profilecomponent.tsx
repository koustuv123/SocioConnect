import React, { useEffect, useState } from 'react';
import { postRoute } from '../utils/AppConstants';
import Tweets from './Tweets';
import './profilecomp.css';

const ProfileComponent = () => {
    const [username, setUsername] = useState('');
    const [posts, setPosts] = useState<{ id: number, captions: string, image: string, posted_by: string, title: string, user_id: number }[]>([]);
    const [friendsCount, setFriendsCount] = useState(0);

    useEffect(() => {
        // Fetch username from localStorage
        const storedUsername = localStorage.getItem('username');
        if (storedUsername) {
            setUsername(storedUsername);
        }

        // Fetch posts by the user
        fetch(postRoute + `/${localStorage.getItem('ID')}`)
            .then(response => response.json())
            .then(data => {
                setPosts(data);
            })
            .catch(error => console.log(error));

        // Fetch friends and set friends count
        const fetchFriendsCount = async () => {
            try {
                const userId = localStorage.getItem('ID');
                if (userId) {
                    const response = await fetch(`http://localhost:9090/friends/${userId}`);
                    const friends = await response.json();
                    setFriendsCount(friends.length);
                }
            } catch (error) {
                console.error("Error fetching friends:", error);
            }
        };

        fetchFriendsCount();
    }, []);

    return (
        <div>
            <div className="content__container">
                <p className="content__container__text">
                    Hello {username}
                </p>
            </div>

            <div className="profile-container">
                <div className="profile-posts">
                    <h2>Posts Details:</h2>
                    {posts.map((post, index) => (
                        <div key={index} className="post">
                            <p>{post.captions}</p>
                            <p>{post.title}</p>
                        </div>
                    ))}
                </div>

                <div className="profile-tweets">
                    <h2>Shoots:</h2>
                    <Tweets />
                </div>
                
                <div className="friends">
                    <h3>Friends: {friendsCount}</h3>
                </div>
            </div>
        </div>
    );
};

export default ProfileComponent;
