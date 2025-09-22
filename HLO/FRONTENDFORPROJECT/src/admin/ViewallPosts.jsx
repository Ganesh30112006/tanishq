import React, { useEffect, useState } from 'react';
import axios from 'axios';
import config from '../config';
import './admin.css';

const ViewAllPosts = () => {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get(`${config.url}/post/viewallposts`);
      setPosts(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch posts. ' + err.message);
    }
  };

  return (
    <div className="post-table-container">
      <h3 className="post-heading">All Posts</h3>

      <p style={{ textAlign: "center", color: "green", fontWeight: "bolder" }}>{error}</p>

      <div className="table-responsive">
        <table className="post-table" style={{ textAlign: "center" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Author</th>
              <th>Content</th>
              <th>Date</th>
              <th>URL</th>
              <th>Image</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post, index) => (
              <tr key={index}>
                <td>{post.id}</td>
                <td>{post.title}</td>
                <td>{post.author}</td>
                <td>{post.content}</td>
                <td>{post.date}</td>
                <td>
                  <a href={post.url} target="_new" rel="noopener noreferrer">
                    Visit
                  </a>
                </td>
                <td>
                  <iframe
                    src={`${config.url}/post/displaypostimage?id=${post.id}`}
                    alt="Post"
                    className="table-image"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewAllPosts;
