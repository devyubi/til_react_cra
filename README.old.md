# Context API

- React 는 컴포넌트를 위한 state 가 있음 (useState)
- React 는 글로벌 state 가 있음 (Context)
- React 에서 전역 변수를 context 라고 함
- 모든 각각의 컴포넌트는 전역 변수, 즉 Context 를 활용 할 수 있음

## 예시

- 로그인 인증 기능
- 테마 (스킨) 기능 (다크모드, 화이트모드 등)
- 과도하게 쓰는 것은 추천하지 않음

## 편리한 npm 들이 추천됨

- Redux Tool kit : 가장 난이도가 높음
- Recoil : 가장 난이도 낮음
- Zustands : 적극 추천 (해외 갈 때 무조건 필수)

## Props Drilling 의 문제 Sample

- 컴포넌트의 useState 에서 발생하는 state 관리 문제

### 1.1 기본 구조

```jsx
import React from "react";

// Header 컴포넌트
function Header() {
  return <header>헤더</header>;
}
// Footer 컴포넌트
function Footer() {
  return <footer>하단</footer>;
}
// Main 컴포넌트
function Main() {
  return (
    <main>
      <Character></Character>
      <Friend></Friend>
      <Point></Point>
      <Map></Map>
      <FAQ></FAQ>
    </main>
  );
}
// Character : 캐릭터 관리
function Character() {
  return <div>캐릭터 컴포넌트</div>;
}
// Character 선택
function ChoiceCharacter() {
  return <div>캐릭터 선택</div>;
}
// 친구 관리
function Friend() {
  return <div>친구관리</div>;
}
// Point 구매
function Point() {
  return <div>포인트 구매 서비스</div>;
}
// 주변 지도 서비스
function Map() {
  return <div>주변 지도 서비스</div>;
}
// 고객센터
function FAQ() {
  return <div>고객센터</div>;
}

function App() {
  return (
    <div>
      <Header></Header>
      <Main></Main>
      <Footer></Footer>
    </div>
  );
}

export default App;
```

### 1.2 useState 로 사용자 정보 전달

- 단계 1. 첫번째 props 전달

```jsx
import React, { useState } from "react";

// Header 컴포넌트
function Header({ userInfo }) {
  return <header>헤더</header>;
}
// Footer 컴포넌트
function Footer({ userInfo }) {
  return <footer>하단</footer>;
}
// Main 컴포넌트
function Main({ userInfo }) {
  return (
    <main>
      <Character></Character>
      <Friend></Friend>
      <Point></Point>
      <Map></Map>
      <FAQ></FAQ>
    </main>
  );
}
// 캐릭터 관리
function Character() {
  return <div>캐릭터 컴포넌트</div>;
}
// 캐릭터 선택
function ChoiceCharacter() {
  return <div>캐릭터 선택 서비스</div>;
}
// 친구관리
function Friend() {
  return <div>친구관리 서비스</div>;
}
// 포인트 구매
function Point() {
  return <div>포인트구매서비스</div>;
}

// 주변 지도 서비스
function Map() {
  return <div>주변 지도 서비스</div>;
}

// 고객센터
function FAQ() {
  return <div>고객센터</div>;
}

function App() {
  // 사용자 정보를 위한 리액트변수
  const [userInfo, setUserInfo] = useState({
    userId: "",
    userName: "",
    userRole: "GUEST",
  });
  return (
    <div>
      <Header userInfo={userInfo}></Header>
      <Main userInfo={userInfo}></Main>
      <Footer userInfo={userInfo}></Footer>
    </div>
  );
}

export default App;
```

- 단계 2. 두번째 props 전달

```jsx
import React, { useState } from "react";

// Header 컴포넌트
function Header({ userInfo, setUserInfo }) {
  const handleClickLogin = () => {
    const user = { userId: "ub", userName: "문유비", userRole: "MEMBER" };
    setUserInfo(user);
  };
  const handleClickLogout = () => {
    const user = { userId: "", userName: "", userRole: "GUEST" }; // 로그아웃 상태
    setUserInfo(user);
  };
  return (
    <header>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <p>로고</p>
        <nav>
          {/* 사용자가 로그인에 따라 화면 구성 */}
          {userInfo.userId === "" ? (
            <div>
              <button onClick={handleClickLogin}>로그인</button>
              <button>회원가입</button>
            </div>
          ) : (
            <div>
              <button onClick={handleClickLogout}>로그아웃</button>
              <button>{userInfo.userName}님 회원정보 수정</button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
// Footer 컴포넌트
function Footer({ userInfo }) {
  return (
    <footer>
      {userInfo.userId === "" ? (
        <div>로그인해주세요</div>
      ) : (
        <div>{userInfo.userName}님 로그인 되었습니다.</div>
      )}
    </footer>
  );
}
// Main 컴포넌트
function Main({ userInfo }) {
  return (
    <main>
      {userInfo.userId === "" ? (
        <div>로그인이 필요한 서비스 입니다</div>
      ) : (
        <div>
          <Character userInfo={userInfo}></Character>
          <Friend userInfo={userInfo}></Friend>
          <Point userInfo={userInfo}></Point>
          <Map userInfo={userInfo}></Map>
          <FAQ userInfo={userInfo}></FAQ>
        </div>
      )}
    </main>
  );
}
// 캐릭터 관리
function Character({ userInfo }) {
  return (
    <div>
      <h2>{userInfo.userName}님 캐릭터 관리</h2>
      <ChoiceCharacter userInfo={userInfo}></ChoiceCharacter>
    </div>
  );
}
// 캐릭터 선택
function ChoiceCharacter({ userInfo }) {
  return <div>{userInfo.userName}님 캐릭터 선택 서비스</div>;
}
// 친구관리
function Friend({ userInfo }) {
  return <div>{userInfo.userName}님 친구관리 서비스</div>;
}
// 포인트 구매
function Point({ userInfo }) {
  return <div>{userInfo.userName}님 포인트구매서비스</div>;
}

// 주변 지도 서비스
function Map({ userInfo }) {
  return <div>{userInfo.userName}님 주변 지도 서비스</div>;
}

// 고객센터
function FAQ({ userInfo }) {
  return <div>{userInfo.userName}님 고객센터</div>;
}

function App() {
  // 사용자 정보를 위한 리액트변수
  const [userInfo, setUserInfo] = useState({
    userId: "",
    userName: "",
    userRole: "GUEST",
  });
  return (
    <div>
      <Header userInfo={userInfo} setUserInfo={setUserInfo}></Header>
      <Main userInfo={userInfo}></Main>
      <Footer userInfo={userInfo}></Footer>
    </div>
  );
}

export default App;
```

### 1.3 useState 로 전달한 경우 기준

- useState 변수는 3단계 이상 (3번 이상) 전달하지 않도록 하자
- 공통으로 사용하는 변수. 즉, state 라면 context를 활용하자

## context 로 해결하기

- /src/contexts 라는 폴더로 관리를 함
- `UserInfoContext`.jsx 생성

```jsx
import { Children, createContext } from "react";

// context : 리엑트용 글로벌 변수
export const UserInfoContext = createContext();
// Provider : 리엑트용 글로벌 변수를 사용하는 JSX
export const UserInfoProvider = ({ children }) => {
  // js 자리
  const [userInfo, setUserInfo] = useState({
    userId: "",
    userName: "",
    userRole: "GUEST",
  });
  // jsx 자리
  return (
    <UserInfoContext.Provider value={(userInfo, setUserInfo)}>
      {children}
    </UserInfoContext.Provider>
  );
};
```

alt+shift+o : 안쓰는거 한방에 다 날려줌
.eslintrc.json 에 "react/react-in-jsx-scope": "off" 해당 문구 있어야함

### 2. context 활용 (App.jsx)

```jsx
import { useContext } from "react";
import { UserInfoContext, UserInfoProvider } from "./contexts/UserInfoContext";

// Header 컴포넌트
function Header() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo, setUserInfo } = useContext(UserInfoContext);

  const handleClickLogin = () => {
    const user = { userId: "ub", userName: "문유비", userRole: "MEMBER" };
    setUserInfo(user);
  };
  const hanldeClickLogout = () => {
    const user = { userId: "", userName: "", userRole: "GUEST" };
    setUserInfo(user);
  };
  return (
    <header>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <p>로고</p>
        <nav>
          {/* 사용자가 로그인에 따라 화면구성 */}
          {userInfo.userId === "" ? (
            <div>
              <button onClick={handleClickLogin}>로그인</button>
              <button>회원가입</button>
            </div>
          ) : (
            <div>
              <button onClick={hanldeClickLogout}>로그아웃</button>
              <button>{userInfo.userName}님 회원정보수정</button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
// Footer 컴포넌트
function Footer() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  return (
    <footer>
      {userInfo.userId === "" ? (
        <div>현재 로그인 안되었어요.</div>
      ) : (
        <div>{userInfo.userName}님 로그인되었어요.</div>
      )}
    </footer>
  );
}
// Main 컴포넌트
function Main() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  return (
    <main>
      {userInfo.userId === "" ? (
        <div>로그인을 하셔야 서비스 이용가능합니다.</div>
      ) : (
        <div>
          <Character></Character>
          <Friend></Friend>
          <Point></Point>
          <Map></Map>
          <FAQ></FAQ>
        </div>
      )}
    </main>
  );
}
// 캐릭터 관리
function Character() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  return (
    <div>
      <h2>{userInfo.userName}님 캐릭터 관리</h2>
      <ChoiceCharacter userInfo={userInfo}></ChoiceCharacter>
    </div>
  );
}
// 캐릭터 선택
function ChoiceCharacter() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  return <div>{userInfo.userName}님 캐릭터 선택 서비스</div>;
}
// 친구관리
function Friend() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  return <div>{userInfo.userName}님 친구관리 서비스</div>;
}
// 포인트 구매
function Point() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  return <div>{userInfo.userName}님 포인트구매서비스</div>;
}

// 주변 지도 서비스
function Map() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  return <div>{userInfo.userName}님 주변 지도 서비스</div>;
}

// 고객센터
function FAQ() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  return <div>{userInfo.userName}님 고객센터</div>;
}

function App() {
  return (
    <div>
      <UserInfoProvider>
        <Header></Header>
        <Main></Main>
        <Footer></Footer>
      </UserInfoProvider>
    </div>
  );
}

export default App;
```

## 응용 / 테마 만들어 적용하기

- /src/contexts/UserThemeContext.jsx 파일 생성

```jsx
import { createContext, useContext, useState } from "react";

export const UserThemeContext = createContext();
export const UserThemeProvider = ({ children }) => {
  const [bg, setBg] = useState("#ffdff8");
  return (
    <UserThemeContext.Provider value={{ bg, setBg }}>
      {children}
    </UserThemeContext.Provider>
  );
};
```

- 응용 (App.jsx)

```jsx
import { useContext } from "react";
import { UserInfoContext, UserInfoProvider } from "./contexts/UserInfoContext";
import {
  UserThemeContext,
  UserThemeProvider,
} from "./contexts/UserThemeContext";

// Header 컴포넌트
function Header() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo, setUserInfo } = useContext(UserInfoContext);
  const { bg } = useContext(UserThemeContext);

  const handleClickLogin = () => {
    const user = { userId: "ub", userName: "문유비", userRole: "MEMBER" };
    setUserInfo(user);
  };
  const hanldeClickLogout = () => {
    const user = { userId: "", userName: "", userRole: "GUEST" };
    setUserInfo(user);
  };
  return (
    <header style={{ background: bg }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <p>로고</p>
        <nav>
          {/* 사용자가 로그인에 따라 화면구성 */}
          {userInfo.userId === "" ? (
            <div>
              <button onClick={handleClickLogin}>로그인</button>
              <button>회원가입</button>
            </div>
          ) : (
            <div>
              <button onClick={hanldeClickLogout}>로그아웃</button>
              <button>{userInfo.userName}님 회원정보수정</button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
// Footer 컴포넌트
function Footer() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  const { bg } = useContext(UserThemeContext);
  return (
    <footer style={{ background: bg }}>
      {userInfo.userId === "" ? (
        <div>현재 로그인 안되었어요.</div>
      ) : (
        <div>{userInfo.userName}님 로그인되었어요.</div>
      )}
    </footer>
  );
}
// Main 컴포넌트
function Main() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  const { bg } = useContext(UserThemeContext);
  return (
    <main style={{ background: bg }}>
      {userInfo.userId === "" ? (
        <div>로그인을 하셔야 서비스 이용가능합니다.</div>
      ) : (
        <div>
          <Character></Character>
          <Friend></Friend>
          <Point></Point>
          <Map></Map>
          <FAQ></FAQ>
        </div>
      )}
    </main>
  );
}
// 캐릭터 관리
function Character() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  const { setBg } = useContext(UserThemeContext);
  const handleClick = _color => {
    setBg(_color);
  };
  return (
    <div>
      <h2>{userInfo.userName}님 캐릭터 관리</h2>
      <div>
        <button onClick={() => handleClick("#fef0ca")}>테마1</button>
        <button onClick={() => handleClick("#f6ffb6")}>테마2</button>
        <button onClick={() => handleClick("#cbfff5")}>테마3</button>
        <button onClick={() => handleClick("#ffd3f9")}>테마4</button>
        <button onClick={() => handleClick("#ffd2eb")}>테마5</button>
      </div>
    </div>
  );
}
// 캐릭터 선택
function ChoiceCharacter() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  return <div>{userInfo.userName}님 캐릭터 선택 서비스</div>;
}
// 친구관리
function Friend() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  return <div>{userInfo.userName}님 친구관리 서비스</div>;
}
// 포인트 구매
function Point() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  return <div>{userInfo.userName}님 포인트구매서비스</div>;
}

// 주변 지도 서비스
function Map() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  return <div>{userInfo.userName}님 주변 지도 서비스</div>;
}

// 고객센터
function FAQ() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  return <div>{userInfo.userName}님 고객센터</div>;
}

function App() {
  return (
    <div>
      <UserThemeProvider>
        <UserInfoProvider>
          <Header></Header>
          <Main></Main>
          <Footer></Footer>
        </UserInfoProvider>
      </UserThemeProvider>
    </div>
  );
}

export default App;
```

## 응용 버켓 만들어 적용하기

- /src/contexts/UserBucketContext.jsx 파일 생성

```jsx
import { createContext, useState } from "react";

export const UserBucketContext = createContext();
export const UserBucketProvider = ({ children }) => {
  const [bucketList, setBucketList] = useState([]);
  const [total, setTotal] = useState(0);
  return (
    <UserBucketContext.Provider value={{ bucketList, setBucketList }}>
      {children}
    </UserBucketContext.Provider>
  );
};
```

- App.jsx

```jsx
import { useContext } from "react";
import {
  UserBucketContext,
  UserBucketProvider,
} from "./contexts/UserBucketContext";
import { UserInfoContext, UserInfoProvider } from "./contexts/UserInfoContext";
import {
  UserThemeContext,
  UserThemeProvider,
} from "./contexts/UserThemeContext";

// Header 컴포넌트
function Header() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo, setUserInfo } = useContext(UserInfoContext);
  const { bg } = useContext(UserThemeContext);
  const { bucketList } = useContext(UserBucketContext);

  const handleClickLogin = () => {
    const user = { userId: "ub", userName: "문유비", userRole: "MEMBER" };
    setUserInfo(user);
  };
  const handleClickLogout = () => {
    const user = { userId: "", userName: "", userRole: "GUEST" };
    setUserInfo(user);
  };
  return (
    <header style={{ background: bg }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <p>로고</p>
        <nav>
          {/* 사용자가 로그인에 따라 화면구성 */}
          {userInfo.userId === "" ? (
            <div>
              <button onClick={handleClickLogin}>로그인</button>
              <button>회원가입</button>
            </div>
          ) : (
            <div>
              <button onClick={handleClickLogout}>로그아웃</button>
              <button>{userInfo.userName}님 회원정보수정</button>
              <span>{bucketList.length} 개의 상품 장바구니</span>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
// Footer 컴포넌트
function Footer() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  const { bg } = useContext(UserThemeContext);
  return (
    <footer style={{ background: bg }}>
      {userInfo.userId === "" ? (
        <div>현재 로그인 안되었어요.</div>
      ) : (
        <div>{userInfo.userName}님 로그인되었어요.</div>
      )}
    </footer>
  );
}
// Main 컴포넌트
function Main() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  const { bg } = useContext(UserThemeContext);
  return (
    <main style={{ background: bg }}>
      {userInfo.userId === "" ? (
        <div>로그인을 하셔야 서비스 이용가능합니다.</div>
      ) : (
        <div>
          <Character></Character>
          <Friend></Friend>
          <Point></Point>
          <Map></Map>
          <FAQ></FAQ>
        </div>
      )}
    </main>
  );
}
// 캐릭터 관리
function Character() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  const { setBg } = useContext(UserThemeContext);
  const handleClick = _color => {
    setBg(_color);
  };
  return (
    <div>
      <h2>{userInfo.userName}님 캐릭터 관리</h2>
      <div>
        <button onClick={() => handleClick("#fef0ca")}>테마1</button>
        <button onClick={() => handleClick("#f6ffb6")}>테마2</button>
        <button onClick={() => handleClick("#cbfff5")}>테마3</button>
        <button onClick={() => handleClick("#ffd3f9")}>테마4</button>
        <button onClick={() => handleClick("#ffd2eb")}>테마5</button>
      </div>
    </div>
  );
}
// 캐릭터 선택
function ChoiceCharacter() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  return <div>{userInfo.userName}님 캐릭터 선택 서비스</div>;
}
// 친구관리
function Friend() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  return <div>{userInfo.userName}님 친구관리 서비스</div>;
}
// 포인트 구매
function Point() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  const { bucketList, setBucketList } = useContext(UserBucketContext);
  const handleClick = _goodId => {
    setBucketList([...bucketList, _goodId]);
  };
  return (
    <div onClick={() => handleClick("사과")}>
      {userInfo.userName}님 포인트구매서비스
    </div>
  );
}

// 주변 지도 서비스
function Map() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  return <div>{userInfo.userName}님 주변 지도 서비스</div>;
}

// 고객센터
function FAQ() {
  // 글로벌 리액트 변수인 context 에 접근하였다.
  const { userInfo } = useContext(UserInfoContext);
  return <div>{userInfo.userName}님 고객센터</div>;
}

function App() {
  return (
    <div>
      <UserThemeProvider>
        <UserBucketProvider>
          <UserInfoProvider>
            <Header />
            <Main />
            <Footer />
          </UserInfoProvider>
        </UserBucketProvider>
      </UserThemeProvider>
    </div>
  );
}

export default App;
```

# useReducer

- useState 는 간단한 state 를 관리, 업데이트
- useReducer 는 복잡한 state 를 복잡하게 관리, 업데이트
- useReducer 는 state (상태) 와 `state 업데이트를 분리`하여 관리

## 1. useState를 useReducer 로 변경해보기

```jsx
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const minus = () => {
    setCount(count - 1);
  };
  const add = () => {
    setCount(count + 1);
  };
  return (
    <div>
      <p>현재숫자: {count}</p>
      <button onClick={minus}>감소</button>
      <button onClick={add}>증가</button>
    </div>
  );
}

export default App;
```

- useReducer 로 변경

```jsx
import { useReducer, useState } from "react";

// state 를 관리하는 기능을 분리해서 공급한다.
// state  매개변수 : 현재의 상태
// action 매개변수 : 어떤 액션, 즉 상황인지 정보를 가짐.
// reducer 함수는 state 가 변하면 state 를 처리하는 함수
function reducer(state, action) {
  // action 은 객체로서 action.type 과 action.payload 가 있음
  console.log(action);
  switch (action.type) {
    case "add":
      return { count: state.count + 1 };
    case "minus":
      return { count: state.count - 1 };
  }
}

function App() {
  // useRedcuer(리듀서함수명, 초기값)
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <div>
      <p>현재숫자: {state.count}</p>
      <button onClick={() => dispatch({ type: "minus" })}>감소</button>
      <button onClick={() => dispatch({ type: "add" })}>증가</button>
    </div>
  );
}

export default App;
```

## 2. 다양한 예제

- 예제 1

```jsx
import { useReducer } from "react";

// 1. Reduce 함수 만들기
function reducer(state, action) {
  // {type: "이름바꾸기", payload: "문유비"}
  switch (action.type) {
    case "이름바꾸기":
      return { ...state, name: action.payload };
    case "나이바꾸기":
      return { ...state, age: action.payload };
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, { name: "", age: 29 });
  return (
    <div>
      <p>
        이름: {state.name}/ 나이: {state.age}
      </p>
      <input
        type="text"
        value={state.name}
        placeholder="이름을 입력하세요."
        onChange={e =>
          dispatch({ type: "이름바꾸기", payload: e.target.value })
        }
      />
      <input
        type="text"
        value={state.age}
        placeholder="나이를 입력하세요."
        onChange={e =>
          dispatch({ type: "나이바꾸기", payload: e.target.value })
        }
      />
    </div>
  );
}

export default App;
```

- 글 정렬

```jsx
import { useReducer, useState } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "add":
      return [...state, { key: new Date(), text: action.payload }];
    case "delete":
      return state.filter(item => item.key !== action.payload);
    case "clear":
      return [];
    case "desc": // 내림차순 (최근 것이 먼저 출력)
      return [...state].sort((a, b) => b.key - a.key); // sort : 정렬
    case "asc": // 올림차순 (오래된 것이 먼저 출력)
      return [...state].sort((a, b) => a.key - b.key);
  }
}
function App() {
  const [todos, dispatch] = useReducer(reducer, []);
  const [txt, setTxt] = useState("");
  return (
    <div>
      <h1>
        간단한 Todo List{" "}
        <button onClick={() => dispatch({ type: "clear" })}>전체 삭제</button>
        <button onClick={() => dispatch({ type: "desc" })}>최신 글 정렬</button>
        <button onClick={() => dispatch({ type: "asc" })}>
          오래 된 글 정렬
        </button>
      </h1>
      <div>
        <input
          type="text"
          value={txt}
          onChange={e => setTxt(e.target.value)}
          placeholder="할일을 입력해주세요."
        />
        <button
          onClick={() => {
            dispatch({ type: "add", payload: txt });
            setTxt("");
          }}
        >
          할일 추가
        </button>
      </div>
      <div>
        {todos.map(item => (
          <div key={item.key}>
            {item.key.toString()} : {item.text}
            <button
              onClick={() => dispatch({ type: "delete", payload: item.key })}
            >
              삭제
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
```

- 최신 글 자동 정렬

```jsx
import { useReducer, useState } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "add": {
      const newItem = { key: Date.now(), text: action.payload };
      return [...state, newItem].sort((a, b) => b.key - a.key);
    }
    case "delete":
      return state.filter(item => item.key !== action.payload);
    case "clear":
      return [];
    case "desc":
      return [...state].sort((a, b) => b.key - a.key);
    case "asc":
      return [...state].sort((a, b) => a.key - b.key);
    default:
      return state;
  }
}
function App() {
  const [todos, dispatch] = useReducer(reducer, []);
  const [txt, setTxt] = useState("");
  return (
    <div>
      <h1>
        간단한 Todo List{" "}
        <button onClick={() => dispatch({ type: "clear" })}>전체 삭제</button>
        <button onClick={() => dispatch({ type: "desc" })}>최신 글 정렬</button>
        <button onClick={() => dispatch({ type: "asc" })}>
          오래 된 글 정렬
        </button>
      </h1>
      <div>
        <input
          type="text"
          value={txt}
          onChange={e => setTxt(e.target.value)}
          placeholder="할일을 입력해주세요."
        />
        <button
          onClick={() => {
            dispatch({ type: "add", payload: txt });
            setTxt("");
          }}
        >
          할일 추가
        </button>
      </div>
      <div>
        {todos.map(item => (
          <div key={item.key}>
            {item.key.toString()} : {item.text}
            <button
              onClick={() => dispatch({ type: "delete", payload: item.key })}
            >
              삭제
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
```

- 상단 코드 수정해야함.
  이상한 글 나옴

## 3. 프로젝트 규모에 따른 Reducer 구조

- 소규모, 중규모, 대형프로젝트

## 3.1. 초기 코드

```jsx
import { useReducer } from "react";

// 1. 초기 상태
const initialState = { count: 0 };
// 2. 리듀서 함수
function reducer(state, action) {
  switch (action.type) {
    case "add":
      return { count: state.count + 1 };
    case "minus":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
    default:
      return state;
  }
}
// 3. 리듀서 활용 컴포넌트
function Count() {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      <h2>카운터 컴포넌트</h2>
      <p>현재 카운트 : {state.count}</p>
      <button onClick={() => dispatch({ type: "add" })}>더하기</button>
      <button onClick={() => dispatch({ type: "minus" })}>빼기</button>
      <button onClick={() => dispatch({ type: "reset" })}>초기화</button>
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>useReducer 예제</h1>
      <Count />
    </div>
  );
}

export default App;
```

## 3.2. 소규모 프로젝트라면?

- /src/components/counter 폴더 생성
- CounterReducer.js 생성

```jsx
// 1. 초기 상태
export const initialState = { count: 0 };
// 2. 리듀서 함수
export function reducer(state, action) {
  switch (action.type) {
    case "add":
      return { count: state.count + 1 };
    case "minus":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
    default:
      return state;
  }
}
```

- Counter.jsx 생성

```jsx
import { useReducer } from "react";
import { initialState, reducer } from "./CounterReducer";

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      <h2>카운터 컴포넌트</h2>
      <p>현재 카운트 : {state.count}</p>
      <button onClick={() => dispatch({ type: "add" })}>더하기</button>
      <button onClick={() => dispatch({ type: "minus" })}>빼기</button>
      <button onClick={() => dispatch({ type: "reset" })}>초기화</button>
    </div>
  );
}

export default Counter;
```

## 3.3. 중규모 프로젝트라면?

- /src/components/counter_mid 폴더 생성
- CounterMid.jsx

- /src/store/reducers 폴더 생성
- counterMidReducer.js

- /src/store/initialstates 폴더 생성
- counterMidInitState.js

## 3.4. 대규모 프로젝트(모듈기반)라면?

- /src/modules 폴더 생성
- /src/modules/counter 폴더 생성
- countInitialState.js 파일 생성

```js
// 1. 초기 상태
export const initialState = { count: 0 };
```

- countTypes.js 파일 생성

```js
export const ADD = "add";
export const MINUS = "minus";
export const RESET = "reset";
```

- countReducer.js 파일 생성

```js
import { ADD, MINUS, RESET } from "./countTypes";

// 2. 리듀서 함수
export function countReducer(state, action) {
  switch (action.type) {
    case ADD:
      return { count: state.count + 1 };
    case MINUS:
      return { count: state.count - 1 };
    case RESET:
      return { count: 0 };
    default:
      return state;
  }
}
```

- countActions.js 파일 생성

```js
import { ADD, MINUS, RESET } from "./countTypes";

export const add = () => ({ type: ADD });
export const minus = () => ({ type: MINUS });
export const reset = () => ({ type: RESET });
```

- /src/components/Counter.jsx 파일 생성

```jsx
import { useReducer } from "react";
import { countReducer } from "../modules/counter/countReducer";
import { initialState } from "../modules/counter/countInitialState";
import { add, minus, reset } from "../modules/counter/countActions";

function Counter() {
  const [state, dispatch] = useReducer(countReducer, initialState);
  return (
    <div>
      <h2>카운터 컴포넌트</h2>
      <p>현재 카운트 : {state.count}</p>
      <button onClick={() => dispatch(add())}>더하기</button>
      <button onClick={() => dispatch(minus())}>빼기</button>
      <button onClick={() => dispatch(reset())}>초기화</button>
    </div>
  );
}

export default Counter;
```

# useReducer + Context

## 1. 앱의 배경색 변경하기

- useState 버전

```jsx
import { useState } from "react";

function App() {
  const [color, setColor] = useState("white");
  return (
    <div style={{ backgroundColor: color, height: "100vh" }}>
      <h1>배경 색상 변경</h1>
      <button onClick={() => setColor("#FCF3FB")}>분홍색</button>
      <button onClick={() => setColor("#C2C1EE")}>보라색</button>
      <button onClick={() => setColor("white")}>초기화</button>
    </div>
  );
}

export default App;
```

- useReducer 버전 마이그레이션 (코드 업데이트)

```jsx
import { useState } from "react";
// 1. 초기값 설정
const initialState = "white";
// 2. Reducer 함수 만들기
function reducer(state, action) {
  switch (action.type) {
    case "#FCF3FB":
      return "#FCF3FB";
    case "#C2C1EE":
      return "#C2C1EE";
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

function App() {
  // const [color, setColor] = useState("white");
  const [state, dispatch] = useState("white");
  return (
    <div style={{ backgroundColor: color, height: "100vh" }}>
      <h1>배경 색상 변경</h1>
      <button onClick={() => dispatch({ type: "#FCF3FB" })}>분홍색</button>
      <button onClick={() => dispatch({ type: "#C2C1EE" })}>보라색</button>
      <button onClick={() => dispatch({ type: "white" })}>초기화</button>
    </div>
  );
}

export default App;
```

- Context API 도입 (React 전역변수 - 전역상태)
- /src/contexts 폴더 생성
- ColorContext.jsx 파일 생성
- 단계 1.

```jsx
import { createContext } from "react";

const ColorContext = createContext();
const ColorContextProvider = ({ children }) => {
  return (
    <ColorContext.Provider value={"white"}>{children}</ColorContext.Provider>
  );
};
```

- 단계 2. export

```jsx
import { createContext } from "react";

export const ColorContext = createContext();
export const ColorContextProvider = ({ children }) => {
  return (
    <ColorContext.Provider value={"white"}>{children}</ColorContext.Provider>
  );
};
```

- 단계3

```jsx
import { createContext, useReducer } from "react";

// 1. 초기값 설정
const initialState = "white";

// 2. Reducer 함수 만들기
function reducer(state, action) {
  switch (action.type) {
    case "#FCF3FB":
      return "#FCF3FB";
    case "#C2C1EE":
      return "#C2C1EE";
    case "RESET":
      return initialState;
    default:
      return state;
  }
}
export const ColorContext = createContext();
export const ColorContextProvider = ({ children }) => {
  // 3번 state 생성
  const [color, dispatch] = useReducer(reducer, initialState);
  return (
    <ColorContext.Provider value={{ color, dispatch }}>
      {children}
    </ColorContext.Provider>
  );
};
```

- 4단계 (활용하기)

```jsx
import { useContext } from "react";
import { ColorContext, ColorContextProvider } from "./contexts/ColorContext";

function ColorComponent() {
  const { color, dispatch } = useContext(ColorContext);
  return (
    <div style={{ backgroundColor: color, height: "100vh" }}>
      <h1>배경 색상 변경</h1>
      <button onClick={() => dispatch({ type: "#FCF3FB" })}>분홍색</button>
      <button onClick={() => dispatch({ type: "#C2C1EE" })}>보라색</button>
      <button onClick={() => dispatch({ type: "white" })}>초기화</button>
    </div>
  );
}
function App() {
  return (
    <ColorContextProvider>
      <ColorComponent />
    </ColorContextProvider>
  );
}

export default App;
```

## 2. 테마 적용하기 및 로컬 스토리지에 저장해서 관리하기

- useState 로 진행해보기

```css
/* index.css */
@import url("https://fonts.googleapis.com/css2?family=Noto+Sans:ital,wght@0,100..900;1,100..900&display=swap");

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  outline-style: none;
}
a {
  text-decoration: none;
  color: #000;
}
ul,
ol {
  list-style: none;
}
html {
}
body {
  font-family: "ddag";
}

.app-container {
  flex-direction: column;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  transition:
    background 0.3s ease,
    color 0.3s ease;
}
.dark {
  background-color: #1e1b27;
  color: #c2c1ee;
}
.light {
  background-color: #fcf3fb;
  color: #c2c1ee;
}
button {
  margin-top: 20px;
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
}
```

- App.jsx

```jsx
import { useState } from "react";
import "./index.css";
function App() {
  const [theme, setTheme] = useState("light");
  return (
    <div className={`app-container dark ${theme}`}>
      <h1>{theme === "light" ? "라이트모드" : "다크모드"}</h1>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        모드전환
      </button>
    </div>
  );
}

export default App;
```

- useReducer 버전

```jsx
import { useReducer } from "react";
import "./index.css";

// 1. 초기값 세팅
const initialState = "light";
// 2. Reducer 함수 세팅
function reducer(state, action) {
  switch (action.type) {
    case "TOGGLE":
      return state === "light" ? "dark" : "light";
    default:
      return state;
  }
}

function App() {
  // const [theme, setTheme] = useState("light");
  // 3. 위 코드 안씀
  const [theme, dispatch] = useReducer(reducer, initialState);
  return (
    <div className={`app-container dark ${theme}`}>
      <h1>{theme === "light" ? "라이트모드" : "다크모드"}</h1>
      <button onClick={() => dispatch({ type: "TOGGLE" })}>모드전환</button>
    </div>
  );
}

export default App;
```

- Context API 마이그레이션
- /src/contexts 폴더
- ThemeContext.jsx 파일 생성

- 단계 1

```jsx
import { createContext } from "react";

const ThemeContext = createContext();
const ThemeContextProvider = ({ children }) => {
  return <ThemeContext.Provider value={0}>{children}</ThemeContext.Provider>;
};
```

- 단계 2. useReducer 적용

```jsx
import { createContext, useReducer } from "react";

// 1. 초기값 세팅
const initialState = "light";
// 2. Reducer 함수 세팅
function reducer(state, action) {
  switch (action.type) {
    case "TOGGLE":
      return state === "light" ? "dark" : "light";
    default:
      return state;
  }
}

export const ThemeContext = createContext();
export const ThemeContextProvider = ({ children }) => {
  // 3. 위 코드 안씀
  const [theme, dispatch] = useReducer(reducer, initialState);
  return (
    <ThemeContext.Provider value={{ theme, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
};
```

- 3단계 Context 활용

```jsx
import { useContext } from "react";
import { ThemeContext, ThemeContextProvider } from "./contexts/ThemeContext";
import "./index.css";

function Main() {
  const { theme, dispatch } = useContext(ThemeContext);
  return (
    <div className={`app-container ${theme}`}>
      <h1>{theme === "light" ? "라이트모드" : "다크모드"}</h1>
      <button onClick={() => dispatch({ type: "TOGGLE" })}>모드전환</button>
    </div>
  );
}

function App() {
  return (
    <ThemeContextProvider>
      <Main />
    </ThemeContextProvider>
  );
}

export default App;
```

- 로컬스토리지 적용 해보기
- 전역으로 보관하고 있는 `Theme 를 저장`해야함
- /src/contexts/ThemeContext.jsx 대상

```jsx
import { createContext, useEffect, useReducer } from "react";

// 1. 초기값 세팅
const initialState = "light";
// 2. Reducer 함수 세팅
function reducer(state, action) {
  switch (action.type) {
    case "TOGGLE":
      const nowTheme = state === "light" ? "dark" : "light";
      // 글자보관
      localStorage.setItem("theme", nowTheme);
      return nowTheme;
    case "INIT":
      return action.payload || "light";
    default:
      return state;
  }
}

export const ThemeContext = createContext();
export const ThemeContextProvider = ({ children }) => {
  // js 자리

  // 3. 위 코드 안씀
  const [theme, dispatch] = useReducer(reducer, initialState);

  // 최초로 local Storage 에서 값 불러들임
  useEffect(() => {
    const result = localStorage.getItem("theme");
    dispatch({ type: "INIT", payload: result });
  }, []);
  // jsx 자리
  return (
    <ThemeContext.Provider value={{ theme, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
};
```

## 3. 감정 이모지 선택기 만들기

- useState 버전

```jsx
import { useState } from "react";

function App() {
  const [emotion, setEmotion] = useState("");

  const emotions = ["😊", "😢", "😡", "😱", "😴", "😍", "😤", "🤢", "🤔", "😭"];

  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h1>오늘 내 기분은?</h1>

      {/* 선택된 감정 표시 */}
      <h2 style={{ fontSize: "50px" }}>{emotion || "❓"}</h2>

      {/* 이모지 버튼 목록 */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "10px",
          maxWidth: "290px", // ✅ 핵심 수정
          margin: "0 auto",
        }}
      >
        {emotions.map(emo => (
          <button
            key={emo}
            onClick={() => setEmotion(emo)}
            style={{
              fontSize: "30px",
              cursor: "pointer",
              background: emotion === emo ? "#d1e7ff" : "white",
              border: "2px solid #ccc",
              borderRadius: "8px",
              width: "50px",
              height: "50px",
              padding: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {emo}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
```

```jsx
import { useReducer } from "react";

// 1. 초기값
const initialState = "😊";

// 2. 리듀서 함수
function reducer(state, action) {
  switch (action.type) {
    case "😊":
    case "😢":
    case "😡":
    case "😱":
    case "😴":
    case "😍":
    case "😤":
    case "🤢":
    case "🤔":
    case "😭":
      return action.type;
    default:
      return state;
  }
}

function App() {
  // 3. useReducer 선언
  const [emotion, dispatch] = useReducer(reducer, initialState);

  // 이모지 배열
  const emotions = ["😊", "😢", "😡", "😱", "😴", "😍", "😤", "🤢", "🤔", "😭"];

  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h1>오늘 내 기분은?</h1>

      {/* 선택된 감정 표시 */}
      <h2 style={{ fontSize: "50px" }}>{emotion || "❓"}</h2>

      {/* 이모지 버튼 목록 */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
          maxWidth: "290px",
          margin: "0 auto",
          transition: "0.3s",
        }}
      >
        {emotions.map(emo => (
          <button
            key={emo}
            onClick={() => dispatch({ type: emo })}
            style={{
              fontSize: "30px",
              cursor: "pointer",
              background: emotion === emo ? "#d1e7ff" : "white",
              border: "2px solid #ccc",
              borderRadius: "8px",
              width: "50px",
              height: "50px",
              padding: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {emo}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
```

- Context API 마이그레이션
- /src/contexts 폴더
- EmotionContext.jsx 생성

- 1 단계 (컨텍스트와 프로바이더 생성)

```jsx
import { createContext } from "react";

const EmotionContext = createContext();
const EmotionContextProvider = ({ children }) => {
  return (
    <EmotionContext.Provider value={0}>{children}</EmotionContext.Provider>
  );
};
```

- 2 단계 (Export)

```jsx
import { createContext } from "react";

// 1. 초기값
const initialState = "😊";
// 2. 리듀서 함수
function reducer(state, action) {
  switch (action.type) {
    case "😊":
    case "😢":
    case "😡":
    case "😱":
    case "😴":
    case "😍":
    case "😤":
    case "🤢":
    case "🤔":
    case "😭":
      return action.type;
    default:
      return state;
  }
}

export const EmotionContext = createContext();
export const EmotionContextProvider = ({ children }) => {
  return (
    <EmotionContext.Provider value={{ emotion, dispatch }}>
      {children}
    </EmotionContext.Provider>
  );
};
```

- 3 단계 (useReducer 이동)

```jsx
import { createContext, useReducer } from "react";

// 1. 초기값
const initialState = "😊";

// 2. 리듀서 함수
function reducer(state, action) {
  switch (action.type) {
    case "😊":
    case "😢":
    case "😡":
    case "😱":
    case "😴":
    case "😍":
    case "😤":
    case "🤢":
    case "🤔":
    case "😭":
      return action.type;
    default:
      return state;
  }
}

// 3. Context 생성
export const EmotionContext = createContext();

// 4. Context Provider 컴포넌트
export const EmotionContextProvider = ({ children }) => {
  const [emotion, dispatch] = useReducer(reducer, initialState);

  return (
    <EmotionContext.Provider value={{ emotion, dispatch }}>
      {children}
    </EmotionContext.Provider>
  );
};
```

- 4 단계 (활용)

```jsx
// app.jsx
import { useContext } from "react";
import { EmotionContext } from "./contexts/EmotionContext";

function App() {
  const { emotion, dispatch } = useContext(EmotionContext);

  const emotions = ["😊", "😢", "😡", "😱", "😴", "😍", "😤", "🤢", "🤔", "😭"];

  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h1>오늘 내 기분은?</h1>

      <h2 style={{ fontSize: "50px" }}>{emotion || "❓"}</h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
          maxWidth: "290px",
          margin: "0 auto",
          transition: "0.3s",
        }}
      >
        {emotions.map(emo => (
          <button
            key={emo}
            onClick={() => dispatch({ type: emo })}
            style={{
              fontSize: "30px",
              cursor: "pointer",
              background: emotion === emo ? "#d1e7ff" : "white",
              border: "2px solid #ccc",
              borderRadius: "8px",
              width: "50px",
              height: "50px",
              padding: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {emo}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
```

- 로컬 스토리지 적용

```jsx
import { createContext, useEffect, useReducer } from "react";

// 1. 초기값
const initialState = "😊";

// 2. 리듀서 함수
function reducer(state, action) {
  switch (action.type) {
    case "INIT":
      return action.payload;
    case "😊":
    case "😢":
    case "😡":
    case "😱":
    case "😴":
    case "😍":
    case "😤":
    case "🤢":
    case "🤔":
    case "😭":
      localStorage.setItem("emotion", action.type);
      return action.type;
    default:
      return state;
  }
}

// 3. Context 생성
export const EmotionContext = createContext();

// 4. Context Provider 컴포넌트
export const EmotionContextProvider = ({ children }) => {
  // js 자리
  const [emotion, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const result = localStorage.setItem("emotion", emotion);
    if (result) {
      dispatch({ type: "INIT", payload: result });
    }
  }, [emotion, isSelected]);
  // jsx 자리
  return (
    <EmotionContext.Provider value={{ emotion, dispatch }}>
      {children}
    </EmotionContext.Provider>
  );
};
```

- 하루에 한번만 이모지 등록하게 하기
- App.jsx

```jsx
import { useContext } from "react";
import {
  EmotionContext,
  EmotionContextProvider,
} from "./contexts/EmotionContext";

function Emotion() {
  const { emotion, dispatch, isSelected, setIsSelected } =
    useContext(EmotionContext);
  const bgColors = {
    happy: "yellow",
    sad: "blue",
    angry: "red",
  };
  const message = {
    happy: "지금 나는 😊 행복해요!",
    sad: "지금 나는 😢 슬퍼요...",
    angry: "지금 나는 🤬 화났어요!",
  };
  return (
    <div
      style={{
        backgroundColor: bgColors[emotion],
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        transition: "0.3s",
      }}
    >
      <h1>오늘의 기분 등록하기</h1>
      <h2>{message[emotion]}</h2>
      <div>
        <button
          disabled={isSelected}
          onClick={() => {
            dispatch({ type: "HAPPY" });
            setIsSelected(true);
          }}
        >
          😊
        </button>
        <button
          disabled={isSelected}
          onClick={() => {
            dispatch({ type: "SAD" });
            setIsSelected(true);
          }}
        >
          😢
        </button>
        <button
          disabled={isSelected}
          onClick={() => {
            dispatch({ type: "ANGRY" });
            setIsSelected(true);
          }}
        >
          🤬
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <EmotionContextProvider>
      <Emotion />
    </EmotionContextProvider>
  );
}

export default App;
```

- EmotionContext.jsx

```jsx
import { createContext, useEffect, useReducer, useState } from "react";
// 1. 초기값
const initialState = "happy";
// 2. 리듀서함수
function reducer(state, action) {
  switch (action.type) {
    case "HAPPY":
      return "happy";
    case "SAD":
      return "sad";
    case "ANGRY":
      return "angry";
    case "INIT":
      return action.payload;
    default:
      return state;
  }
}
export const EmotionContext = createContext();
export const EmotionContextProvider = ({ children }) => {
  // js 자리
  const [emotion, dispatch] = useReducer(reducer, initialState);
  // 등록이 가능여부를 관리
  const [isSelected, setIsSelected] = useState(false);

  // 날짜를 생성하는 함수 : 2025-07-24 생성
  const getTodayKey = () => {
    return new Date().toISOString().slice(0, 10);
  };

  useEffect(() => {
    const result = localStorage.getItem("emotionDay");
    if (result) {
      // { date: "2025-07-24", emotion: "happy"}
      // JSON.parse 는 js 로 변환하기
      const { date, emotion } = JSON.parse(result);

      // 오늘 날짜를 읽어옮 : 2025-07-24
      const today = getTodayKey();
      // 오늘 날짜와 json 으로 불러온 날짜가 같다면.
      if (date === today) {
        dispatch({ type: "INIT", payload: emotion });
        setIsSelected(true);
      }
    }
  }, []);

  useEffect(() => {
    if (isSelected) {
      const today = getTodayKey();
      // { date: "2025-07-24", emotion: "happy"}
      localStorage.setItem(
        "emotionDay",
        JSON.stringify({ date: today, emotion: emotion }),
      );
      // 셋팅 끝났으니까 버튼 비활성화
      setIsSelected(true);
    }
  }, [emotion, isSelected]);
  // jsx 자리
  return (
    // isSelected 를 추가해서 전달함.
    <EmotionContext.Provider
      value={{ emotion, dispatch, isSelected, setIsSelected }}
    >
      {children}
    </EmotionContext.Provider>
  );
};
```

## 4. 종합 예제

- react 에는 react 전용 변수. 즉 state 가 2종류 있음
- 1. 컴포넌트에서만 생성 및 관리되는 useState 가 있음
- 2. react 전체 영역에서 생성 및 관리되는 context가 있음
- state가 바뀌면 공통적으로 rerendering이 일어남.

### 4.1 context 를 다루는 context 전용 API가 있음

- context 는 대표적으로 사용자정보, 테마, 장바구니 등에 활용함
- 라이브러리도 꽤 많음 (RTK: Redux Toolkit, Recoil, Zustands 등)
- context 를 다루기 위한 좋은 도구로 useReducer 를 활용했었음

### 4.2 useReducer 란 ?

- useState 에 비해서 다양하게 state 를 관리할 수 있음
- useReducer 에서의 state 와 action, reducer 함수에 대해서 반드시 이해해야함

### 4.3 예제

- context 를 모아둔 폴더 즉, src/contexts 폴더 생성 (혹은 있는지 확인)
- TodoContext.jsx 생성

```jsx
// 1. Todo 를 위한 context 생성

import { createContext } from "react";

// 1.1 Todo 데이터를 위한 context
export const TodoStateContext = createContext(null);
// 1.2 Todo 데이터 업데이트를 위한 context
export const TodoDispatchContext = createContext(null);
```

- TodoProvider.jsx 생성 (contexts 폴더 내에)

```jsx
// 2. Provider 생성

import { useReducer } from "react";
import { TodoDispatchContext, TodoStateContext } from "./TodoContext";

// 2.1. 초기값 생성
const initialTodoState = [];
// 2.2. 리듀서 함수 생성
function todoReducer(state, action) {
  switch (action.type) {
    case "add":
      // action  = {type:"add", payload:"안녕하세요."}
      return [
        ...state,
        { id: new Date(), text: action.payload, completed: false },
      ];
    case "toggle":
      // action  = {type:"toggle", payload:아이디 }
      return state.map(item =>
        item.id === action.payload
          ? { ...item, completed: !item.completed }
          : item,
      );
    case "delete":
      // action  = {type:"delete", payload:아이디 }
      return state.filter(item => item.id !== action.payload);
    default:
      return state;
  }
}
// 2.3. Provider 생성
export function TodoProvider({ children }) {
  const [todos, dispatch] = useReducer(todoReducer, initialTodoState);
  return (
    <TodoStateContext.Provider value={todos}>
      <TodoDispatchContext.Provider value={dispatch}>
        {children}
      </TodoDispatchContext.Provider>
    </TodoStateContext.Provider>
  );
}
```

- App.jsx

```jsx
import { TodoProvider } from "./contexts/TodoProvider";

function App() {
  return <TodoProvider>App</TodoProvider>;
}

export default App;
```

- /src/components/todo 폴더 생성
- 아래 모두 생성 (생성 후 rfce - Enter키)
- TodoAdd.jsx : 추가용 컴포넌트
- TodoList.jsx : 목록용 컴포넌트
- TodoItem.jsx : 하나의 Todo 컴포넌트
