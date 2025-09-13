import React, { useEffect, useState } from 'react';

const CommentList = ({
  apiBaseUrl,
  commentCardClick,
  selectedComment = null,
  height = null,
}) => {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    if (!apiBaseUrl) {
      console.error('API base URL is missing for CommentList!');
      return;
    }

    const fetchComments = async () => {
      try {
        const response = await fetch(`${apiBaseUrl}/comments`);
        const data = await response.json();
        setComments(data);
      } catch (error) {
        console.error('Error fetching comments:', error);
      }
    };

    fetchComments();
  }, [apiBaseUrl]);

  // useEffect(() => {
  //   if (selectedComment) {
  //     document.getElementById('Card_' + selectedComment).scrollIntoView({
  //       behavior: 'smooth', // "auto" or "smooth"
  //       block: 'center', // vertical alignment: "start", "center", "end", "nearest"
  //       inline: 'center', // horizontal alignment (for inline scrolling)
  //     });
  //   }
  // }, [selectedComment]);

  const onCommentCardClick = (comment) => {
    if (commentCardClick) {
      commentCardClick(comment);
    }
  };

  return (
    <div
      className="p-4"
      style={{
        height: height === null ? 'calc(100vh - 5px)' : height,
        overflow: 'auto',
      }}
    >
      <div>
        {comments.map((comment) => {
          return (
            <div
              id={'Card_' + comment.id}
              onClick={() => onCommentCardClick(comment)}
              className={`cursor-pointer p-2 shadow-md hover:shadow:sm transition-transform duration-300 hover:scale-101 border hover:border-2 rounded-md ml-3 my-2 text-[13px] ${
                selectedComment === comment.id
                  ? 'border-red-400 border-2'
                  : 'border-[#005AAA]'
              }`}
              key={comment.id}
            >
              <div className="flex justify-start ml-4 flex-col items-start">
                <span className="text-[12px] font-bold">{comment.email}</span>
                <span className="" style={{ lineHeight: '10px' }}>
                  {comment.name}
                </span>
              </div>
              <span className="relative z-1 p-1 left-[-16px] top-[-22px] rounded-[50%] bg-[#005AAA] text-white font-semibold inline text-[11px]">
                {/* <div className=""> */}
                {comment.name[0].toUpperCase() +
                  comment.name[comment.name.length - 1].toUpperCase()}
              </span>

              <div className="p-2">
                id:{comment.id} {comment.body}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CommentList;
