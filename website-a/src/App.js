import React, { Suspense, useEffect, useState } from 'react';

const PostList = React.lazy(() => import('sharedComponents/PostList'));
const UserList = React.lazy(() => import('sharedComponents/UserList'));
const CommentList = React.lazy(() => import('sharedComponents/CommentList'));

const apiBaseUrl = 'https://jsonplaceholder.typicode.com';
const App = () => {
  const [selectedComment, setSelectedComment] = useState(null);
  const onMyCommentClick = (comment) => {
    setSelectedComment(comment?.id);
    document.getElementById('fact_' + comment?.id).scrollIntoView({
      behavior: 'smooth',
      block: 'center',
      inline: 'center',
    });
  };

  const sendSelectedComment = (id) => {
    document.getElementById('Card_' + id).scrollIntoView({
      behavior: 'smooth',
      block: 'center',
      inline: 'center',
    });
    return setSelectedComment(id);
  };

  const facts = [
    { id: 42, factName: 'Fact 42' },
    { id: 7, factName: 'Fact 7' },
    { id: 88, factName: 'Fact 88' },
    { id: 15, factName: 'Fact 15' },
    { id: 63, factName: 'Fact 63' },
    { id: 29, factName: 'Fact 29' },
    { id: 96, factName: 'Fact 96' },
    { id: 54, factName: 'Fact 54' },
    { id: 81, factName: 'Fact 81' },
    { id: 36, factName: 'Fact 36' },
    { id: 11, factName: 'Fact 11' },
    { id: 67, factName: 'Fact 67' },
    { id: 22, factName: 'Fact 22' },
    { id: 75, factName: 'Fact 75' },
    { id: 49, factName: 'Fact 49' },
    { id: 94, factName: 'Fact 94' },
    { id: 3, factName: 'Fact 3' },
    { id: 58, factName: 'Fact 58' },
    { id: 19, factName: 'Fact 19' },
    { id: 86, factName: 'Fact 86' },
    { id: 40, factName: 'Fact 40' },
    { id: 72, factName: 'Fact 72' },
    { id: 10, factName: 'Fact 10' },
    { id: 90, factName: 'Fact 90' },
    { id: 31, factName: 'Fact 31' },
    { id: 53, factName: 'Fact 53' },
    { id: 27, factName: 'Fact 27' },
    { id: 98, factName: 'Fact 98' },
    { id: 6, factName: 'Fact 6' },
    { id: 46, factName: 'Fact 46' },
    { id: 20, factName: 'Fact 20' },
    { id: 70, factName: 'Fact 70' },
    { id: 13, factName: 'Fact 13' },
    { id: 83, factName: 'Fact 83' },
    { id: 35, factName: 'Fact 35' },
    { id: 61, factName: 'Fact 61' },
    { id: 9, factName: 'Fact 9' },
    { id: 92, factName: 'Fact 92' },
    { id: 25, factName: 'Fact 25' },
    { id: 50, factName: 'Fact 50' },
    { id: 4, factName: 'Fact 4' },
    { id: 85, factName: 'Fact 85' },
    { id: 17, factName: 'Fact 17' },
    { id: 77, factName: 'Fact 77' },
    { id: 41, factName: 'Fact 41' },
    { id: 65, factName: 'Fact 65' },
    { id: 2, factName: 'Fact 2' },
    { id: 91, factName: 'Fact 91' },
    { id: 28, factName: 'Fact 28' },
    { id: 56, factName: 'Fact 56' },
    { id: 8, factName: 'Fact 8' },
    { id: 73, factName: 'Fact 73' },
    { id: 33, factName: 'Fact 33' },
    { id: 97, factName: 'Fact 97' },
    { id: 14, factName: 'Fact 14' },
    { id: 60, factName: 'Fact 60' },
    { id: 23, factName: 'Fact 23' },
    { id: 47, factName: 'Fact 47' },
    { id: 1, factName: 'Fact 1' },
    { id: 84, factName: 'Fact 84' },
    { id: 39, factName: 'Fact 39' },
    { id: 66, factName: 'Fact 66' },
    { id: 12, factName: 'Fact 12' },
    { id: 74, factName: 'Fact 74' },
    { id: 30, factName: 'Fact 30' },
    { id: 55, factName: 'Fact 55' },
    { id: 5, factName: 'Fact 5' },
    { id: 95, factName: 'Fact 95' },
    { id: 18, factName: 'Fact 18' },
    { id: 68, factName: 'Fact 68' },
    { id: 38, factName: 'Fact 38' },
    { id: 80, factName: 'Fact 80' },
    { id: 21, factName: 'Fact 21' },
    { id: 62, factName: 'Fact 62' },
    { id: 34, factName: 'Fact 34' },
    { id: 93, factName: 'Fact 93' },
    { id: 16, factName: 'Fact 16' },
    { id: 71, factName: 'Fact 71' },
    { id: 44, factName: 'Fact 44' },
    { id: 99, factName: 'Fact 99' },
    { id: 26, factName: 'Fact 26' },
    { id: 51, factName: 'Fact 51' },
    { id: 37, factName: 'Fact 37' },
    { id: 78, factName: 'Fact 78' },
    { id: 32, factName: 'Fact 32' },
    { id: 100, factName: 'Fact 100' },
    { id: 24, factName: 'Fact 24' },
    { id: 48, factName: 'Fact 48' },
    { id: 59, factName: 'Fact 59' },
    { id: 87, factName: 'Fact 87' },
    { id: 43, factName: 'Fact 43' },
    { id: 79, factName: 'Fact 79' },
    { id: 64, factName: 'Fact 64' },
    { id: 57, factName: 'Fact 57' },
    { id: 45, factName: 'Fact 45' },
    { id: 82, factName: 'Fact 82' },
    { id: 52, factName: 'Fact 52' },
    { id: 89, factName: 'Fact 89' },
    { id: 76, factName: 'Fact 76' },
  ];

  return (
    <>
      <div style={{ padding: 16 }} className="text-[13px] p-5">
        {/* <h1>Website A (Host)</h1>
        <h2>My Income returned from Child: {income}</h2>
        <p>
          This component is loaded remotely at runtime via Module Federation.
        </p> */}
        <div className="flex gap-2">
          <div className="w-[50%] p-4">
            <h2 className="font-bold">Facts</h2>
            <div
              className="p-4"
              style={{ height: 'calc(100vh - 105px)', overflow: 'auto' }}
            >
              {facts.map((fact) => {
                return (
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      sendSelectedComment(fact.id);
                    }}
                    className={`m-3 text-[15px] font-semibold`}
                  >
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    euismod, nulla nec volutpat tincidunt, justo libero lacinia
                    massa, eget bibendum odio risus eget nisl. Morbi ultrices,
                    nisl{' '}
                    <span
                      id={'fact_' + fact.id}
                      className={`
                      font-bold cursor-pointer
                      ${
                        selectedComment === fact.id
                          ? 'text-[red]'
                          : 'text-[orange]'
                      }`}
                    >
                      {fact.factName}
                    </span>{' '}
                    sit amet dictum laoreet, neque sapien convallis enim, in
                    ullamcorper orci orci nec nisi. Vivamus at risus id magna
                    cursus tempor. Proin sodales justo sed sapien fermentum, non
                    egestas magna eleifend.
                  </div>
                );
              })}
            </div>
          </div>

          <div className="w-[50%] p-4">
            <h2 className="font-bold">Comments</h2>
            <CommentList
              apiBaseUrl={apiBaseUrl}
              commentCardClick={onMyCommentClick}
              selectedComment={selectedComment}
              height={'calc(100vh - 90px)'}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
