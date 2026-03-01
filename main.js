document.addEventListener('DOMContentLoaded', () => {
    // -------------------------
    // 文字サイズ変更機能
    // -------------------------
    const root = document.documentElement;
    const btnSmall = document.getElementById('btn-size-small');
    const btnNormal = document.getElementById('btn-size-normal');
    const btnLarge = document.getElementById('btn-size-large');

    const sizeButtons = [btnSmall, btnNormal, btnLarge];

    const updateFontSize = (sizePx, activeButton) => {
        // CSS変数のベースフォントサイズを変更
        root.style.setProperty('--base-font-size', `${sizePx}px`);

        // アクティブなボタンのスタイリングを更新
        sizeButtons.forEach(btn => {
            if (btn) btn.classList.remove('active');
        });
        if (activeButton) {
            activeButton.classList.add('active');
        }
    };

    if (btnSmall) {
        btnSmall.addEventListener('click', () => updateFontSize(14, btnSmall));
    }

    if (btnNormal) {
        btnNormal.addEventListener('click', () => updateFontSize(16, btnNormal));
        // 初期状態を「標準」にセット
        btnNormal.classList.add('active');
    }

    if (btnLarge) {
        btnLarge.addEventListener('click', () => updateFontSize(20, btnLarge));
    }

    // -------------------------
    // スムーズスクロール
    // -------------------------
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href').substring(1);
            if (!targetId) return;

            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // フォーカスを当ててアクセシビリティを保つ
                targetElement.setAttribute('tabindex', '-1');
                targetElement.focus();
            }
        });
    });

    // -------------------------
    // 追従する「戻る」ボタンの表示制御
    // -------------------------
    const floatingBackBtn = document.getElementById('floating-back-btn');
    if (floatingBackBtn) {
        window.addEventListener('scroll', () => {
            // スクロール量が300pxを超えたらボタンを表示
            if (window.scrollY > 300) {
                floatingBackBtn.classList.add('show');
            } else {
                floatingBackBtn.classList.remove('show');
            }
        });
    }

    // -------------------------
    // 音声ガイド (Web Speech API)
    // -------------------------
    const btnTtsToggle = document.getElementById('btn-tts-toggle');
    let isSpeaking = false;

    // 要約された読み上げ用のテキスト
    const ttsScript = `
こくほナビ。やさしい国保あんない。

このサイトでは、国民健康保険の「保険料のしくみ」をご説明します。

国民健康保険の保険料は、今の収入ではなく、前年の所得で決まります。
4月から翌年3月までを1つの年度と考え、これを分割して支払います。

たとえば、7月に支払うのは7月分の保険料ではなく、1年分を分割した最初の支払いにあたります。
そのため、退職して今の収入が減ったとしても、保険料は前年の所得で計算されているため、高く感じることがあります。

また、一定の条件を満たす方は、保険料が年金から天引きされます。
4月と6月は仮の金額で引かれ、7月に確定したあと、8月以降は新しい金額になります。

なお、会社都合での退職や、所得が大きく減少して保険料の支払いが難しい場合は、申請によって金額が減額される減免制度があります。
詳しくは、お住まいの市区町村の窓口にご相談ください。
`;

    if (btnTtsToggle && 'speechSynthesis' in window) {
        const synth = window.speechSynthesis;

        btnTtsToggle.addEventListener('click', () => {
            if (isSpeaking) {
                // 再生中なら停止
                synth.cancel();
                isSpeaking = false;
                btnTtsToggle.textContent = '再生';
                btnTtsToggle.classList.remove('active');
            } else {
                // 停止中なら再生開始
                const utterThis = new SpeechSynthesisUtterance(ttsScript);
                utterThis.lang = 'ja-JP';
                utterThis.rate = 1.0; // 読み上げ速度

                // 再生終了時の処理
                utterThis.onend = function () {
                    isSpeaking = false;
                    btnTtsToggle.textContent = '再生';
                    btnTtsToggle.classList.remove('active');
                };

                synth.speak(utterThis);
                isSpeaking = true;
                btnTtsToggle.textContent = '停止';
                btnTtsToggle.classList.add('active');
            }
        });
    } else if (btnTtsToggle) {
        // 音声合成非対応ブラウザへのフォールバック
        btnTtsToggle.disabled = true;
        btnTtsToggle.title = 'お使いのブラウザは音声読み上げに対応していません';
    }
});
