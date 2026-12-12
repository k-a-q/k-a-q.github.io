// =========================================================
//  Before / After の画像にマウスを乗せると拡大するスクリプト
//
//  やっていることは「マウスが乗ったら目印(class)を付ける、
//  離れたら外す」だけです。拡大の動き(アニメーション)そのものは
//  style.css の「.is-active」のところに書いてあります。
// =========================================================

// ページ内の Before / After の画像(figure)を全部集める
const figures = document.querySelectorAll('.case-body figure');

// 1枚ずつ、マウスの出入りを見張る
figures.forEach(function (figure) {

  // その事例のかたまり（Before と After を囲む枠）
  const body = figure.closest('.case-body');

  // マウスが乗ったとき
  figure.addEventListener('mouseenter', function () {
    figure.classList.add('is-active');   // 乗った画像：拡大する
    body.classList.add('has-active');    // 枠：もう片方を暗くする
  });

  // マウスが離れたとき
  figure.addEventListener('mouseleave', function () {
    figure.classList.remove('is-active');
    body.classList.remove('has-active');
  });
});


// =========================================================
//  「TOP」ボタン：少し下までスクロールしたら表示する
// =========================================================
const toTop = document.querySelector('.to-top');

window.addEventListener('scroll', function () {
  if (window.scrollY > 600) {        // 上から600px以上スクロールしたら
    toTop.classList.add('is-show');  // 表示
  } else {
    toTop.classList.remove('is-show'); // 戻ったら隠す
  }
});


// =========================================================
//  問い合わせフォーム（ポップアップ）の開け閉め
// =========================================================
const dialog = document.querySelector('#contact-dialog');
const formIframe = document.querySelector('#form-iframe');

// Googleフォームの埋め込みURLと、「資料の種類」の質問番号（entry ID）
const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfrGVhgTWUlz3AECF1Rmqvd2RkOEFIU0WC0Xw0QPaT6alMK9g/viewform?embedded=true';
const TYPE_ENTRY = 'entry.443937518';

// 「お問い合わせ」系のボタン（class="js-open-form"）を押したら開く
document.querySelectorAll('.js-open-form').forEach(function (button) {
  button.addEventListener('click', function () {
    // ボタンに data-type があれば、「資料の種類」を選んだ状態のURLにする
    let url = FORM_URL;
    if (button.dataset.type) {
      url += '&usp=pp_url&' + TYPE_ENTRY + '=' + encodeURIComponent(button.dataset.type);
    }
    formIframe.src = url;
    dialog.showModal();   // ポップアップを開く
  });
});

// ×ボタンで閉じる
document.querySelector('.js-close-form').addEventListener('click', function () {
  dialog.close();
});

// 暗い背景の部分をクリックしても閉じる
dialog.addEventListener('click', function (event) {
  if (event.target === dialog) {
    dialog.close();
  }
});
