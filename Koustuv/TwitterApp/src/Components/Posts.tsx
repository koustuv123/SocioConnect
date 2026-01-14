import React, { useEffect, useState } from 'react';
import { deleteRoute, imageRoute, postRoute } from '../utils/AppConstants';
import { useNavigate } from 'react-router-dom';

const Posts = () => {
    const navigate = useNavigate();
    const [images, setImages] = useState<{ [key: number]: string }>({});
    const [posts, setPosts] = useState<any[]>([]);

    const deletePost = (id: number) => {
        localStorage.removeItem('post');
        fetch(deleteRoute + '/' + id, { method: 'DELETE' });
        window.location.reload();
    }

    const editPost = (id: number) => {
        const post = posts.find((post) => post.id === id);
        if (post) {
            localStorage.setItem('post', JSON.stringify(post));
            navigate('/edit');
        }
    }

    useEffect(() => {
        const fetchPostsAndImages = async () => {
            try {
                const storedData = localStorage.getItem('ID');
                const response = await fetch(postRoute + '/' + storedData);
                const postData = await response.json();

                if (postData.length > 0) {
                    setPosts(postData);
                    const imageRequests = postData.map((post: { image: string; id: any; }) => (
                        fetch(imageRoute + '/' + post.image)
                            .then(response => response.blob())
                            .then(blob => {
                                const imageUrl = URL.createObjectURL(blob);
                                return { id: post.id, url: imageUrl };
                            })
                    ));
                    const fetchedImages = await Promise.all(imageRequests);
                    const imageMap: { [key: number]: string } = {};
                    fetchedImages.forEach(image => {
                        imageMap[image.id] = image.url;
                    });
                    setImages(imageMap);
                } else {
                    console.log("No data found");
                }

                // Fetch friends' posts
                const friendsResponse = await fetch(`http://localhost:9090/friends/${storedData}`);
                const friends = await friendsResponse.json();

                for (const friend of friends) {
                    const friendPostsResponse = await fetch(postRoute + '/' + friend.user2);
                    const friendPostsData = await friendPostsResponse.json();

                    if (friendPostsData.length > 0) {
                        setPosts(prevPosts => [...prevPosts, ...friendPostsData]);
                        const friendImageRequests = friendPostsData.map((post: { image: string; id: any; }) => (
                            fetch(imageRoute + '/' + post.image)
                                .then(response => response.blob())
                                .then(blob => {
                                    const imageUrl = URL.createObjectURL(blob);
                                    return { id: post.id, url: imageUrl };
                                })
                        ));
                        const fetchedFriendImages = await Promise.all(friendImageRequests);
                        const friendImageMap: { [key: number]: string } = {};
                        fetchedFriendImages.forEach(image => {
                            friendImageMap[image.id] = image.url;
                        });
                        setImages(prevImages => ({ ...prevImages, ...friendImageMap }));
                    }
                }
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        fetchPostsAndImages();
    }, []);

    return (
        <>
            {posts.map((post, index) => (
                <div className="post" key={index}>
                    <div className="post__avatar">
                        <img src={images[post.id]} alt="Post Avatar" />
                    </div>
                    <div className="post__body">
                        <div className="post__header">
                            <div className="post__headerText">
                                <h1 style={{ fontWeight: "bold", fontSize: "20px", fontStyle: "italic" }}>
                                    {post.postedBy}
                                    <span className="post__headerSpecial" style={{ display: "flex" }}>
                                        <span className="material-icons post__badge"> verified </span>@{post.postedBy}
                                    </span>
                                </h1>
                            </div>
                            <div className="post__headerDescription">
                                <h1 style={{ fontWeight: "bold", fontSize: "20px" }}>{post.title}</h1>
                                <p>{post.captions}</p>
                            </div>
                        </div>
                        <div>
                            <img src={images[post.id]} alt="Post Image" />
                            <div className="post__footer">
                                <button className="material-icons" style={{ backgroundColor: '#c060a1', color: 'white', borderRadius: '5px', margin: '5px', padding: '5px', width: "100%" }}>View</button>
                                <button className="material-icons" onClick={() => { editPost(post.id) }} style={{ backgroundColor: '#9753a4', color: 'white', borderRadius: '5px', margin: '5px', padding: '5px', width: "100%" }}>Edit</button>
                                <button className="material-icons" onClick={() => { deletePost(post.id) }} style={{ backgroundColor: '#00005c', color: 'white', borderRadius: '5px', margin: '5px', padding: '5px', width: "100%" }}>Delete</button>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </>
    );
};

export default Posts;
