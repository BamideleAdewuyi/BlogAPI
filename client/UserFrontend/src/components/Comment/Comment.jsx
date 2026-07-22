function Comment({ text, author, postedAt }) {
    return(
        <div className="comment">
            <p>{ text }</p>
            <p>{ author }</p>
            <p>{ postedAt }</p>
        </div>
    )
}

export default Comment