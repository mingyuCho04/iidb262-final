// 1. 색 이름 -> 색 코드
const colors = {
  white: "#E6E8E9",
  red: "#D93A2B",
  yellow: "#F5C531",
  blue: "#17418A",
  black: "#1A1A1A",
};

// 2. 배경색 순서 (data-start: 0 흰색, 1 빨강, 2 노랑, 3 파랑, 4 검정)
const bgOrder = ["white", "red", "yellow", "blue", "black"];

// 3. 배경색별 글자색 목록 (배경과 같은 색은 없음)
const textOptions = {
  white: ["black", "red", "blue"],
  red: ["white", "yellow", "black"],
  yellow: ["black", "blue", "red"],
  blue: ["white", "yellow"],
  black: ["white", "yellow", "red"],
};

// 4. 모든 칸 가져오기
const cells = document.querySelectorAll(".cell");

// 5. 칸마다 반복
cells.forEach(function (cell, i) {
  let bgIndex = Number(cell.dataset.start);
  let clicks = 0;

  cell.style.setProperty("--i", i);

  function applyColor() {
    const bgName = bgOrder[bgIndex];
    const options = textOptions[bgName];
    const textName = options[clicks % options.length];

    cell.style.backgroundColor = colors[bgName];
    cell.style.color = colors[textName];
  }

  applyColor();

  // 6. 클릭하면 배경색, 글자색 변경
  cell.addEventListener("click", function () {
    bgIndex = (bgIndex + 1) % bgOrder.length;
    clicks = clicks + 1;
    applyColor();
  });
});
