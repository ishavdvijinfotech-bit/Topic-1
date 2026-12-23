"use client";

import { useState } from "react";

export default function LikeButton() {

    const [likes, setLikes] = useState(0);

    return (
        <div>
            <h2>Like Button</h2>
            <h3>Likes: {likes}</h3>
            <button onClick={() => setLikes(likes + 1)}>
                ❤️ Like
            </button>
        </div>
    );
}