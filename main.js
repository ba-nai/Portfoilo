// 视频懒加载 + 互斥播放 + 折叠面板联动
document.addEventListener('DOMContentLoaded', () => {
  const videos = document.querySelectorAll('video');

  // 点击前只取 metadata，不预下载整段视频
  videos.forEach((video) => {
    video.addEventListener('pointerdown', () => {
      if (video.preload === 'none') {
        video.preload = 'metadata';
      }
    }, { once: true });
  });

  // 同一时间只播放一个视频
  videos.forEach((video) => {
    video.addEventListener('play', () => {
      videos.forEach((other) => {
        if (other !== video && !other.paused) {
          other.pause();
        }
      });
    });
  });

  // 展开一个 details 时，收起其他 details，避免页面过长
  const detailsList = document.querySelectorAll('details');
  detailsList.forEach((detail) => {
    detail.addEventListener('toggle', () => {
      if (detail.open) {
        detailsList.forEach((other) => {
          if (other !== detail && other.open) {
            other.open = false;
          }
        });
      }
    });
  });
});