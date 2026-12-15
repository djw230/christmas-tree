export const PARTICLE_COUNT = 6000;
export const PARTICLE_SIZE = 0.06;
export const TREE_HEIGHT = 15;
export const TREE_RADIUS_BASE = 6;
export const CAMERA_FOV = 45;

export const COLOR_PALETTE = {
  primary: '#ffd98a',   // 暖金光
  secondary: '#ff5964', // 圣诞红
  accent: '#fff7e6',    // 奶白高光
  ice: '#9fd8ff',       // 冰蓝微光
  bg: '#070b18'         // 午夜深蓝
};

// 内置回忆照片：打包在 public/assets/photos/，随站点一起发布，
// 任何设备（手机/电脑）首次打开都会默认加载，无需本机上传。
// 使用相对路径，兼容 GitHub Pages 等子路径部署。
export const GALLERY_IMAGES = [
  'assets/photos/photo-01.jpg',
  'assets/photos/photo-02.jpg',
  'assets/photos/photo-03.jpg',
  'assets/photos/photo-04.jpg',
  'assets/photos/photo-05.jpg',
  'assets/photos/photo-06.jpg',
  'assets/photos/photo-07.jpg',
  'assets/photos/photo-08.jpg',
];
