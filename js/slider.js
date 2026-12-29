$("#slick-slide").slick({
  autoplay: false, //自動再生
  autoplaySpeed: 2500, //スライドの表示速度2.5秒
  arrows: true, //矢印非表示
  dots: true, //インジゲーター表示
  fade: true,
  infinite: true, // ← 追加。最後の次は最初に戻る、最初の前は最後に戻る
  slidesToShow: 1, //1度に1つのスライド表示

  slidesToScroll: 1,
  // 0620追記breakpoint: 768以下でarrows復活
  responsive: [
    {
      breakpoint: 768, // 399px以下のサイズに適用
      settings: {
        arrows: true,
      },
    },
  ],

  //   slider矢印追記
  prevArrow:
    '<button class="slick-prev"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 17L9 12L16 7V17ZM9 12V17H7V7H9V12Z" fill="#B3B3B3"/></svg></button>',

  nextArrow:
    '<button class="slick-next"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 17L15 12L8 7V17ZM15 12V17H17V7H15V12Z" fill="#B3B3B3"/></svg></button>',
});

//   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
// <path d="M8 17L15 12L8 7V17ZM15 12V17H17V7H15V12Z" fill="#B3B3B3"/>
// </svg>

// <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
// <path d="M16 17L9 12L16 7V17ZM9 12V17H7V7H9V12Z" fill="#B3B3B3"/>
// </svg>

// mv用js
// ／htmlの下部でaosが効かなくなったのでこちらに移動0627

$(".slider")
  // 最初のスライドに"add-animation"のclassを付ける(data-slick-index="0"が最初のスライドを指す)
  .on("init", function () {
    $('.slick-slide[data-slick-index="0"]').addClass("add-animation");
  })
  // 通常のオプション
  .slick({
    autoplay: true, // 自動再生ON
    fade: true, // フェードON
    arrows: false, // 矢印OFF
    speed: 3000, // スライド、フェードアニメーションの速度3000ミリ秒
    autoplaySpeed: 5000, // 自動再生速度5000ミリ秒
    pauseOnFocus: false, // フォーカスで一時停止OFF
    pauseOnHover: false, // マウスホバーで一時停止OFF
  })
  .on({
    // スライドが移動する前に発生するイベント
    beforeChange: function (event, slick, currentSlide, nextSlide) {
      // 表示されているスライドに"add-animation"のclassをつける
      $(".slick-slide", this).eq(nextSlide).addClass("add-animation");
      // あとで"add-animation"のclassを消すための"remove-animation"classを付ける
      $(".slick-slide", this).eq(currentSlide).addClass("remove-animation");
    },
    // スライドが移動した後に発生するイベント
    afterChange: function () {
      // 表示していないスライドはアニメーションのclassを外す
      $(".remove-animation", this).removeClass(
        "remove-animation add-animation",
      );
    },
  });
