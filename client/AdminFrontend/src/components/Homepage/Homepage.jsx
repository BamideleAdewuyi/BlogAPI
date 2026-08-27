import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import PostPreview from "../PostPreview/PostPreview";
import styles from "./Homepage.module.css";

function Homepage() {
    const {posts, setPosts} = useOutletContext();
    return (
        <div className={styles.container}>
            <h1>Bloggerman</h1>
            <h1>Posts</h1>
            <div>
                {posts.map(({id, title, text}) => (
                    <PostPreview key={id} title={title} previewText={text} id={id} />
                ))}
            </div>
        </div>
    )
}

export default Homepage;