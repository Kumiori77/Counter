const digits = document.getElementById("digits");
const countButton = document.getElementById("countButton");
const resetButton = document.getElementById("resetButton");

// let count = 0;
// localStorage에서 가져오기
let count = Number(localStorage.getItem("count")) || 0;

// 현재 숫자를 화면에 표시
function renderCount() {
  // 최소 네 자리로 표시
  const text = String(count).padStart(4, "0");

  digits.replaceChildren(
    ...Array.from(text, (character) => {
      const digit = document.createElement("span");
      digit.className = "digit";
      digit.textContent = character;
      return digit;
    }),
  );

  digits.setAttribute("aria-label", `현재 숫자 ${count}`);

  // 숫자 변경 애니메이션 다시 실행
  digits.classList.remove("rolling");
  void digits.offsetWidth;
  digits.classList.add("rolling");
}

// 하단 큰 버튼: 랜덤 숫자 증가
countButton.addEventListener("click", () => {
  // 12부터 57까지 중 랜덤 정수 생성
  // const increment = Math.floor(Math.random() * 46) + 32;
  const increment = 1;

  // 현재 숫자에 더하기
  count += increment;

  // 변경된 숫자 저장
  localStorage.setItem("count", count);

  // 화면 업데이트
  renderCount();
});

// 빨간 버튼: 숫자 초기화
resetButton.addEventListener("click", () => {
  count = 0;

  // 저장된 숫자 초기화
  localStorage.setItem("count", count);
  renderCount();
});

// 최초 화면 표시
renderCount();
