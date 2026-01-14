import React, { useEffect, useState } from 'react';
import { tweetRoute } from '../utils/AppConstants';

const Tweets = () => {
    const [tweets, setTweets] = useState([]);
    const currentUserId = localStorage.getItem('ID');

    const handleEdit = (id: number) => {
        console.log(id);
    };

    const handleDelete = (id: number) => {
        console.log(id);
        fetch(tweetRoute + "/" + id, { method: "DELETE" });
        // Optionally reload tweets after deletion
        fetchTweets();
    };

    const fetchTweets = async () => {
        try {
            const userTweetsResponse = await fetch(tweetRoute + "/" + currentUserId, { method: "GET" });
            const userTweets = await userTweetsResponse.json();

            const friendsResponse = await fetch(`http://localhost:9090/friends/${currentUserId}`, { method: "GET" });
            const friends = await friendsResponse.json();

            const friendTweetsPromises = friends.map(async (friend: any) => {
                const friendTweetsResponse = await fetch(tweetRoute + "/" + friend.user2, { method: "GET" });
                return friendTweetsResponse.json();
            });

            const friendsTweets = await Promise.all(friendTweetsPromises);
            const allTweets = userTweets.concat(...friendsTweets);
            setTweets(allTweets);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchTweets();
    }, []);

    return (
        <div className="container" style={{ display: "flex" }}>
            <h2 style={{ fontSize: '24px', color: '#377dac', marginBottom: '10px' }}>Shoots</h2>
            <div style={{ padding: "20px" }}>
                {tweets && tweets.map((item: any, index: number) => (
                    <div className="col-md-6" key={index} style={{ width: "100%", marginRight: "70px" }}>
                        <div className="card mb-3">
                            <div className="card-body" style={{ marginRight: "70px" }}>
                                <p className="card-text">{item.text}</p>
                                <button onClick={() => handleDelete(item.id)} style={{ backgroundColor: '#772266', color: '#ffffff', border: 'none', borderRadius: '5px', padding: '5px 10px' }}>Delete</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Tweets;
