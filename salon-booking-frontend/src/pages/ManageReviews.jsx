import React, { useEffect, useState } from "react";
import API from "../api/api.js";

export default function ManageReviews() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const fetchReviews = async () => {
      const { data } = await API.get("/admin/reviews");
      setReviews(data.data);
    };
    fetchReviews();
  }, []);

  const deleteReview = async (id) => {
    await API.delete(`/admin/reviews/${id}`);
    setReviews(reviews.filter((r) => r.id !== id));
  };

  return (
    <div>
      <h2>Manage Reviews</h2>
      <ul>
        {reviews.map((r) => (
          <li key={r.id}>
            {r.user.name}: {r.comment} - Rating: {r.rating}
            <button onClick={() => deleteReview(r.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
