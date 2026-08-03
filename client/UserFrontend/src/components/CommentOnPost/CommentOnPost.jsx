function CommentOnPost() {
    return (
        <>
        <div>
            <form onSubmit={}>
                <label htmlFor="newComment">New Comment</label>
                <input type="text" name="newComment" id="newComment" />
                <button type="submit">Post Comment</button>
            </form>
        </div>
        </>
    )
}

export default CommentOnPost