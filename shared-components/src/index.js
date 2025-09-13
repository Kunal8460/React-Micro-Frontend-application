import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
// import PostList from './PostList';
import CommentList from './CommentList';
const App = () => {
  const [selectedComment, setSelectedComment] = useState(null);
  const onMyCommentClick = (comment) => {
    console.log(comment);
  };

  const sendSelectedComment = () => {
    return setSelectedComment(2);
  };
  return (
    <>
      <div>
        <h1>Shared Components Library</h1>
        <p>This is just a container for shared components.</p>
        <button
          className="transition-transform duration-300 hover:scale-101 rounded-md border-[#005AAA] bg-[#005AAA] text-white px-2 py-1 text-[13px] font-semibold cursor-pointer"
          onClick={sendSelectedComment}
        >
          Select Comment
        </button>
      </div>
      <CommentList
        apiBaseUrl={'https://jsonplaceholder.typicode.com'}
        commentCardClick={onMyCommentClick}
        selectedComment={selectedComment}
      />
    </>
  );
};
const container = document.getElementById('root');
const root = createRoot(container);
//root.render(<PostList />);
root.render(<App />);
