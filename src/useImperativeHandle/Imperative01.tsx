import { useImperativeHandle, useRef } from "react"

export default function Imperative01() {
    const postRef = useRef<PostRefHandle | null>(null);
    const handleClick = () => {
        if(postRef.current) {
            postRef.current?.scrollAndFocusAddComment();
        }
    }
    return (
        <div className="container">
            <button onClick={handleClick}>Write a comment.</button>
            <Post ref={postRef}/>
        </div>
    )
}

type PostRefHandle = {
    scrollAndFocusAddComment: () => void;
}
type PostProps = {
    ref: React.Ref<PostRefHandle>
}
function Post({ ref }: PostProps) {
    const commentRef = useRef<CommentListRefHandle | null>(null);
    const addCommentRef = useRef<HTMLInputElement | null>(null);
    useImperativeHandle(ref, () => {
        return {
            scrollAndFocusAddComment() {
                commentRef.current?.scrollToBottom();
                addCommentRef.current?.focus();
            }
        }
    })
    return (
        <>
            <article>
                <p>Welcome to My Blog!</p>
            </article>
            <CommentList ref={commentRef}/>
            <AddComment ref={addCommentRef}/>
        </>
    );
}

type CommentListRefHandle = {
    scrollToBottom: () => void;
};
type CommentListProps = {
    ref: React.Ref<CommentListRefHandle>
};
function CommentList({ ref }: CommentListProps) {
    const divRef = useRef<HTMLDivElement | null>(null);
    useImperativeHandle(ref, () => {
        return {
            scrollToBottom() {
                const node = divRef.current;
                if(node) {
                    node.scrollTop = node.scrollHeight;
                }
            }
        }
    })
    const comments = [];
    for(let i = 0; i < 100; i++) {
        comments.push(<p key={i + 1}>Comment #{i + 1}</p>)
    }
    return (
        <div ref={divRef}>
            {comments}
        </div>
    );
}

type AddCommentRef = {
    ref: React.Ref<HTMLInputElement>
};
function AddComment({ ref }: AddCommentRef) {
    return (
        <input
            type="text"
            name="comment" id="comment"
            placeholder="Add Comment..."
            ref={ref}
        />
    );
}
