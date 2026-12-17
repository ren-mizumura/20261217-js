// 固定位置を計測するための外枠と、見た目を変化させるカード本体を取得
const cardWrappers = document.querySelectorAll(".card-wrapper");
const cards = document.querySelectorAll(".card");

// スクロールイベントで描画処理が重複しないように管理するフラグ
let isTicking = false;

/**
 * 現在のスクロール位置をもとに、各カードの縮小率と明るさを更新する関数
 */
const updateCards = () => {
  const windowHeight = window.innerHeight;

  // 1. 各カードが「画面の下端」から「自分の固定位置（stickyTop）」まで
  //    どれだけ到達したかを 0〜1 の進捗（progress）として計算する
  const progresses = Array.from(cardWrappers).map((wrapper) => {
    const rect = wrapper.getBoundingClientRect();
    // CSS で指定された sticky の top 値（px）を数値として取得
    const stickyTop = parseFloat(getComputedStyle(wrapper).top) || 0;
    const travelDistance = windowHeight - stickyTop;

    // 画面の高さが極端に小さい場合のゼロ除算を防ぐ
    if (travelDistance <= 0) {
      return 0;
    }

    // 画面下端にあるとき 0、固定位置に到達したとき 1 になる計算式
    const rawProgress = (windowHeight - rect.top) / travelDistance;
    // 値を 0〜1 の範囲に収める（クランプ処理）
    return Math.min(Math.max(rawProgress, 0), 1);
  });

  // 2. 各カードについて「自分より後ろにあるカードがどれだけ重なったか」を合計する
  cards.forEach((card, index) => {
    let depth = 0;

    // 自分（index）より後ろのカード（j = index + 1 以降）の進捗を足し合わせる
    for (let j = index + 1; j < progresses.length; j++) {
      depth += progresses[j];
    }

    // 重なりの深さ（depth）に応じて縮小率（scale）と明るさ（brightness）を計算
    // 例: 1枚重なると 0.95倍・明るさ88%、2枚重なると 0.90倍・明るさ76%
    const scale = 1 - depth * 0.05;
    const brightness = 1 - depth * 0.12;

    // 計算したスタイルをカード本体に反映
    card.style.transform = `scale(${scale})`;
    card.style.filter = `brightness(${brightness})`;
  });

  // 描画処理が終わったのでフラグを戻す
  isTicking = false;
};

/**
 * ブラウザの描画タイミング（requestAnimationFrame）に合わせて更新を予約する関数
 */
const requestUpdate = () => {
  if (!isTicking) {
    window.requestAnimationFrame(updateCards);
    isTicking = true;
  }
};

// スクロール時と画面サイズ変更時に更新を実行
window.addEventListener("scroll", requestUpdate, { passive: true });
window.addEventListener("resize", requestUpdate);

// 初期表示時にも一度計算しておく
updateCards();
