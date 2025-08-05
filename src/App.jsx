import AdressForm from "./components/AdressForm";
import CounterSamaple from "./components/CounterSamaple";
import NickNameForm from "./components/NickNameForm";
import useBoolean from "./hooks/useBoolean";
import useMessage from "./hooks/useMessage";
import { useTitle } from "./hooks/useTitle";
import useWindowSize from "./hooks/useWindowSize";

function App() {
  // js
  useTitle("첫화면");
  const { value, toggle, setTrue, setFalse } = useBoolean();
  const showMessage = useMessage();
  const { width, height } = useWindowSize();

  // jsx
  return (
    <div>
      <div>
        <CounterSamaple />
      </div>
      <div>
        <h2>테마적용 {value ? "Black" : "White"}</h2>
        <button onClick={toggle}>테마 토글</button>
        <button onClick={setTrue}>테마 적용</button>
        <button onClick={setFalse}>테마 해제</button>
      </div>
      <div>
        <button onClick={() => showMessage("반가워요")}>메세지 출력하기</button>
      </div>
      <div>
        <h2>화면 너비 : {width}</h2>
        <h2>화면 높이 :{height}</h2>
      </div>
      <div>
        <h2>입력창 처리</h2>
        <NickNameForm />
        <AdressForm />
      </div>
    </div>
  );
}

export default App;
