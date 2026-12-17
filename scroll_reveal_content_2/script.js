// ページ内の .blur-img をすべて取得
const fadeInElements = document.querySelectorAll(".blur-img");

// Intersection Observer のオプション設定
const options = {
  root: null, // ビューポートをルート要素とする
  rootMargin: "0px", // オフセットなし
  threshold: 0.1, // 要素が10%見えたら発火
};

// Intersection Observer のコールバック
const callback = (entries, observe) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // 要素が見えたらクラスを追加
      entry.target.classList.add("show");

      // 一度アニメーションが完了したら、再び監視しない場合は unobserve
      observe.unobserve(entry.target);
    }
  });
};

// 上記のコールバックとオプションを使ってObserverを生成
const observer = new IntersectionObserver(callback, options);

// 取得した要素それぞれをObserverに登録
fadeInElements.forEach(element => {
  observer.observe(element);
});
