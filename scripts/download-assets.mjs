import { createWriteStream, mkdirSync } from 'fs';
import { pipeline } from 'stream/promises';
import path from 'path';

const CDN = 'https://cdn.prod.website-files.com/6821a59ae3bfe30071342488/';

const fonts = [
  { url: CDN + '6821a59ae3bfe300713424ba_texgyreadventor-regular.otf', dest: 'public/fonts/texgyreadventor-regular.otf' },
  { url: CDN + '6821a59ae3bfe300713424bd_texgyreadventor-bold.otf', dest: 'public/fonts/texgyreadventor-bold.otf' },
];

const favicons = [
  { url: CDN + '68a2f2771a0cde72bf0dbde7_faviocn.png', dest: 'public/seo/favicon.png' },
  { url: CDN + '68a2f27ab301710e7a0ab3ad_webclip.png', dest: 'public/seo/apple-touch-icon.png' },
];

const images = [
  // Hero floating cards (circle slider)
  { url: CDN + '6821a59ae3bfe300713424d5_2eeb3457918bde31bfed14ed509f80b6_hero-slider-cover-8.webp', dest: 'public/images/hero-slider-8.webp' },
  { url: CDN + '6821a59ae3bfe300713424d4_a8205c64f42f4b831c38526cf87d0a93_hero-slider-cover-1.webp', dest: 'public/images/hero-slider-1.webp' },
  { url: CDN + '6821a59ae3bfe300713424df_899186bf04465bbe587d2898e0a7b18b_hero-slider-cover-2.webp', dest: 'public/images/hero-slider-2.webp' },
  { url: CDN + '6821a59ae3bfe300713424c5_f6bec1f9a81f7b8c2064e2cab1a42d4e_hero-slider-cover-3.webp', dest: 'public/images/hero-slider-3.webp' },
  { url: CDN + '6821a59ae3bfe300713424c1_3c89dc9fb4121203ab5523944f44bda7_hero-slider-cover-4.webp', dest: 'public/images/hero-slider-4.webp' },
  { url: CDN + '6821a59ae3bfe300713424e1_a3c193392ba9262965b91ca37506d1bf_hero-slider-cover-5.webp', dest: 'public/images/hero-slider-5.webp' },
  { url: CDN + '6821a59ae3bfe300713424d9_9279b3672e3d626d13acea7324adb62b_hero-slider-cover-6.webp', dest: 'public/images/hero-slider-6.webp' },
  { url: CDN + '6821a59ae3bfe300713424da_73a1fc96142a3ff3ef8e7f5e533178c4_hero-slider-cover-7.webp', dest: 'public/images/hero-slider-7.webp' },
  // Hero card decorations
  { url: CDN + '6821a59ae3bfe300713424c3_d08ce3661a205725180d474b3cd53898_flip-pop-1.png', dest: 'public/images/flip-pop-1.png' },
  { url: CDN + '6821a59ae3bfe300713424c2_b6c2aea695bd15b96e4bfaf6535e2479_flip-pop-2.png', dest: 'public/images/flip-pop-2.png' },
  { url: CDN + '6821a59ae3bfe300713424ff_270d353c332d5615b1c2d040bdf8f7fe_flip-photo-3.webp', dest: 'public/images/flip-photo-3.webp' },
  { url: CDN + '6821a59ae3bfe300713424e3_flip-photo-1.avif', dest: 'public/images/flip-photo-1.avif' },
  { url: CDN + '6821a59ae3bfe300713424db_11d838b647835e6b3c12294337653f17_flip-photo-2.webp', dest: 'public/images/flip-photo-2.webp' },
  { url: CDN + '6821a59ae3bfe300713424d6_2ec800d5c5c6818499e1d1a337f4349c_music-note.webp', dest: 'public/images/music-note.webp' },
  { url: CDN + '6821a59ae3bfe300713424fe_97b2808e474197a06a42f51a963ac0d8_flip-photo-5.webp', dest: 'public/images/flip-photo-5.webp' },
  { url: CDN + '6821a59ae3bfe300713424e2_483885f5c0aaefac3bf8e130dadcab41_flip-photo-4.webp', dest: 'public/images/flip-photo-4.webp' },
  { url: CDN + '6821a59ae3bfe300713424d3_fc98d38aff4dffc8afd94f42c1eab9f5_total-view.png', dest: 'public/images/total-view.png' },
  { url: CDN + '6821a59ae3bfe3007134251b_21b59b23948f18a5ca27284510bebcb6_flip-card-bg-2.webp', dest: 'public/images/flip-card-bg-2.webp' },
  { url: CDN + '6821a59ae3bfe300713424dd_750b966be6242b87fdf33a12295a6f44_flip-pop-4.png', dest: 'public/images/flip-pop-4.png' },
  { url: CDN + '6821a59ae3bfe300713424d8_24e3a162301510f41ea1c4c884099164_flip-pop-3.png', dest: 'public/images/flip-pop-3.png' },
  { url: CDN + '6821a59ae3bfe300713424c4_f5d273eae9e37c73ea577bd11e67be74_flip-heart.png', dest: 'public/images/flip-heart.png' },
  { url: CDN + '6821a59ae3bfe30071342501_0abe272ccc3bee7c32f139ad55a07a3e_flip-photo-6.webp', dest: 'public/images/flip-photo-6.webp' },
  { url: CDN + '6821a59ae3bfe300713424f8_0595602631a22acfbdd31167bfef734c_flip-photo-7.webp', dest: 'public/images/flip-photo-7.webp' },
  { url: CDN + '6821a59ae3bfe30071342518_44feb5258812cc31404ce7273d7cb933_flip-photo-8.webp', dest: 'public/images/flip-photo-8.webp' },
  { url: CDN + '6821a59ae3bfe300713424d7_6beadf83eca9123c8921b9f7e166dce0_flip-sound.png', dest: 'public/images/flip-sound.png' },
  { url: CDN + '6821a59ae3bfe30071342506_e0c30de2532df02a4ad8245e76135b32_flip-pin-point-5.png', dest: 'public/images/flip-pin-1.png' },
  { url: CDN + '6821a59ae3bfe30071342508_123298ddd3fe4fa5ab38cc015fdd88a9_flip-pin-point-1.png', dest: 'public/images/flip-pin-2.png' },
  { url: CDN + '6821a59ae3bfe30071342504_ff53200cb5c9c9e4470fb35c98db0c98_flip-pin-point-4.png', dest: 'public/images/flip-pin-3.png' },
  { url: CDN + '6821a59ae3bfe300713424de_e620baf98c1ccae05a0feeda5f8affd7_flip-pin-point-2.png', dest: 'public/images/flip-pin-4.png' },
  { url: CDN + '6821a59ae3bfe300713424fb_aae41ee859311f36740bbfb4f9bfa473_flip-pin-point-3.png', dest: 'public/images/flip-pin-5.png' },
  { url: CDN + '6821a59ae3bfe30071342507_450123f5b59921a87dc705753b688268_flip-photo-9.webp', dest: 'public/images/flip-photo-9.webp' },
  { url: CDN + '6821a59ae3bfe30071342509_1ea53f3488a024149445675ef0aaeb31_flip-photo-10.webp', dest: 'public/images/flip-photo-10.webp' },
  { url: CDN + '6821a59ae3bfe300713424fc_5cca5f9d77cba5e173a785cbf8553c76_flip-headphones.png', dest: 'public/images/flip-headphones.png' },
  { url: CDN + '6821a59ae3bfe30071342500_651febcf4101ccc3fcf887b832ce07bd_flip-ball.webp', dest: 'public/images/flip-ball.webp' },
  { url: CDN + '6821a59ae3bfe300713424e0_a42bd0651b7aae6553bc021a365d96b6_flip-card-bg-3.webp', dest: 'public/images/flip-card-bg-3.webp' },
  { url: CDN + '6821a59ae3bfe300713424dc_fc21ddd00bd49dc6b4190a23a3088d9f_flip-pop-5.png', dest: 'public/images/flip-pop-5.png' },
  { url: CDN + '6821a59ae3bfe30071342505_93cccebfba4ae808a28c6abf32eafad3_creator-badge.png', dest: 'public/images/creator-badge.png' },
  { url: CDN + '6821a59ae3bfe300713424fa_452489448372a2b52dca22c327350682_silver-heart.png', dest: 'public/images/silver-heart.png' },
  // Values / Benefits section
  { url: CDN + '6821a59ae3bfe30071342525_f8dc020d86a7144c5e8ddd62470509bf_values-artist-tag-1.webp', dest: 'public/images/values-artist-tag-1.webp' },
  { url: CDN + '6821a59ae3bfe30071342526_41b0f978da24d295ca87193c05fd1bde_values-artist-tag-2.webp', dest: 'public/images/values-artist-tag-2.webp' },
  { url: CDN + '6821a59ae3bfe30071342519_1b8a83a73017d47924b4a6a510d2702b_values-artist-tag-3.webp', dest: 'public/images/values-artist-tag-3.webp' },
  // Fans section
  { url: CDN + '6821a59ae3bfe30071342602_fan-phone-2.webp', dest: 'public/images/fan-phone-2.webp' },
  { url: CDN + '6821a59ae3bfe30071342603_fan-phone-1.webp', dest: 'public/images/fan-phone-1.webp' },
  { url: CDN + '6821a59ae3bfe30071342600_fan-tag-6.webp', dest: 'public/images/fan-tag-6.webp' },
  { url: CDN + '6821a59ae3bfe300713425fd_fan-tag-1.webp', dest: 'public/images/fan-tag-1.webp' },
  { url: CDN + '6821a59ae3bfe30071342601_fan-tag-2.webp', dest: 'public/images/fan-tag-2.webp' },
  { url: CDN + '6821a59ae3bfe300713425fc_fan-tag-3.webp', dest: 'public/images/fan-tag-3.webp' },
  { url: CDN + '6821a59ae3bfe300713425ff_fan-tag-4.webp', dest: 'public/images/fan-tag-4.webp' },
  { url: CDN + '6821a59ae3bfe300713425fe_fan-tag-5.webp', dest: 'public/images/fan-tag-5.webp' },
  { url: CDN + '6821a59ae3bfe3007134260d_fans-figure.webp', dest: 'public/images/fans-figure.webp' },
  { url: CDN + '6821a59ae3bfe30071342607_unlock-2.webp', dest: 'public/images/unlock-2.webp' },
  { url: CDN + '6821a59ae3bfe3007134260b_unlock-6.webp', dest: 'public/images/unlock-6.webp' },
  { url: CDN + '6821a59ae3bfe3007134260c_unlock-8.webp', dest: 'public/images/unlock-8.webp' },
  { url: CDN + '6821a59ae3bfe30071342606_unlock-4.webp', dest: 'public/images/unlock-4.webp' },
  { url: CDN + '6821a59ae3bfe30071342605_unlock-1.webp', dest: 'public/images/unlock-1.webp' },
  { url: CDN + '6821a59ae3bfe30071342608_unlock-3.webp', dest: 'public/images/unlock-3.webp' },
  // Why Us avatars (sample)
  { url: CDN + '6821a59ae3bfe3007134253d_45781dee538831db52b55ab05662b542_why-us-avatar-2.webp', dest: 'public/images/why-avatar-2.webp' },
  { url: CDN + '6821a59ae3bfe30071342543_520288fc2b13a09ddc7c96c12c287e90_why-us-avatar-1.webp', dest: 'public/images/why-avatar-1.webp' },
  { url: CDN + '6821a59ae3bfe30071342545_cc09fff58d612d9c9d93a7a1509794e8_why-us-avatar-15.webp', dest: 'public/images/why-avatar-15.webp' },
  { url: CDN + '6821a59ae3bfe30071342548_9d93e5a242886b743e312e93880e2003_why-us-avatar-16.webp', dest: 'public/images/why-avatar-16.webp' },
  { url: CDN + '6821a59ae3bfe30071342542_77b71c7e4edbaf3611ed87f333f9873a_why-us-avatar-7.webp', dest: 'public/images/why-avatar-7.webp' },
  { url: CDN + '6821a59ae3bfe3007134253e_da2d54891503b294690626655a436ff8_why-us-avatar-8.webp', dest: 'public/images/why-avatar-8.webp' },
  { url: CDN + '6821a59ae3bfe30071342544_5d98b735ff3f486e564b75302a7e468f_why-us-avatar-9.webp', dest: 'public/images/why-avatar-9.webp' },
  { url: CDN + '6821a59ae3bfe3007134255c_028bcf53f02655c239538de40cf022b6_why-us-avatar-10.webp', dest: 'public/images/why-avatar-10.webp' },
  { url: CDN + '6821a59ae3bfe30071342558_0657ca150adcf46ae3e9080e8f7cb121_why-us-avatar-17.webp', dest: 'public/images/why-avatar-17.webp' },
  { url: CDN + '6821a59ae3bfe30071342540_278d4d6fe543a7eafb4e5484a2ee9871_why-us-avatar-6.webp', dest: 'public/images/why-avatar-6.webp' },
  { url: CDN + '6821a59ae3bfe30071342541_2c61d3ba6bee635bc7b4946692f9de3a_why-us-avatar-11.webp', dest: 'public/images/why-avatar-11.webp' },
  { url: CDN + '6821a59ae3bfe30071342559_f15445828e0abf37d5eb665ace385f71_why-us-avatar-12.webp', dest: 'public/images/why-avatar-12.webp' },
  { url: CDN + '6821a59ae3bfe3007134255a_262f0e6f37537fffbc8fb8c9baae528b_why-us-avatar-19.webp', dest: 'public/images/why-avatar-19.webp' },
  { url: CDN + '6821a59ae3bfe3007134253f_32bc5c3ff8bb6f9e144796d7d7a93781_why-us-avatar-5.webp', dest: 'public/images/why-avatar-5.webp' },
  { url: CDN + '6821a59ae3bfe30071342562_49495a19fb3716bc76db66627cb30466_why-us-avatar-18.webp', dest: 'public/images/why-avatar-18.webp' },
  { url: CDN + '6821a59ae3bfe3007134253b_b9ceb73b6b7816bca6bd15644b6ea301_why-us-avatar-3.webp', dest: 'public/images/why-avatar-3.webp' },
  { url: CDN + '6821a59ae3bfe30071342547_e12a33fb9d5bf41c8d63764e66ac248a_why-us-avatar-14.webp', dest: 'public/images/why-avatar-14.webp' },
  { url: CDN + '6821a59ae3bfe30071342546_dbe91ae094eb96f7f6062825523bca80_why-us-avatar-13.webp', dest: 'public/images/why-avatar-13.webp' },
  { url: CDN + '6821a59ae3bfe3007134253c_031285f6a03c744ddd05324ce123f610_why-us-avatar-4.webp', dest: 'public/images/why-avatar-4.webp' },
  // Why Us trail cards
  { url: CDN + '6821a59ae3bfe30071342571_abd8f51a269cbb6081251206bb096f59_why-us-slide-7.webp', dest: 'public/images/why-slide-7.webp' },
  { url: CDN + '6821a59ae3bfe30071342572_ddda8e4c71763a392bf97cf25f523aca_why-us-slide-1.webp', dest: 'public/images/why-slide-1.webp' },
  { url: CDN + '6821a59ae3bfe30071342576_8b76b1bd28690762bb1df075ebe719ed_why-us-slide-2.webp', dest: 'public/images/why-slide-2.webp' },
  { url: CDN + '6821a59ae3bfe30071342565_c265592b3f26a31c74eb3e73e59c0908_why-us-slide-5.webp', dest: 'public/images/why-slide-5.webp' },
  { url: CDN + '6821a59ae3bfe30071342567_c0c617383b9d69aea3aac216d10c0cc3_why-us-slide-6.webp', dest: 'public/images/why-slide-6.webp' },
  { url: CDN + '6821a59ae3bfe30071342573_f4a7b655308f6083273679bc144ce246_why-us-slide-9.webp', dest: 'public/images/why-slide-9.webp' },
  { url: CDN + '6821a59ae3bfe30071342575_e4596e668836acd7df6cc226f58983e8_why-us-slide-3.webp', dest: 'public/images/why-slide-3.webp' },
  { url: CDN + '6821a59ae3bfe30071342564_685cc5c7348a68c4c94ff4ba1caa310f_why-us-slide-8.webp', dest: 'public/images/why-slide-8.webp' },
  { url: CDN + '6821a59ae3bfe30071342568_4bb12c290490500adf9e521ac8521f98_why-us-slide-4.webp', dest: 'public/images/why-slide-4.webp' },
  // Reviews avatars
  { url: CDN + '6821a59ae3bfe300713425a5_image.avif', dest: 'public/images/review-avatar-0.avif' },
  { url: CDN + '6821a59ae3bfe30071342578_53aa36b7fc177da9a9c02c7a1951dd5a_review-avatar-1.webp', dest: 'public/images/review-avatar-1.webp' },
  { url: CDN + '6821a59ae3bfe30071342561_911bd69732d7194fd29a5c81ec9d5b6f_review-avatar-2.webp', dest: 'public/images/review-avatar-2.webp' },
  { url: CDN + '6821a59ae3bfe30071342560_2d0ac6c37e11f13ccc7b4e915829e195_review-avatar-3.webp', dest: 'public/images/review-avatar-3.webp' },
  { url: CDN + '6821a59ae3bfe30071342579_ff2f10c02dca33917f1f7ce3582e5399_review-avatar-4.webp', dest: 'public/images/review-avatar-4.webp' },
  { url: CDN + '6821a59ae3bfe30071342566_12fa8b22f8e2036c205e523b74935f52_review-avatar-5.webp', dest: 'public/images/review-avatar-5.webp' },
  { url: CDN + '6821a59ae3bfe30071342574_fea1f41b9528ebff09e2f06e88f26116_review-avatar-6.webp', dest: 'public/images/review-avatar-6.webp' },
  { url: CDN + '6821a59ae3bfe30071342577_b8e8468125724fd0d3e6f3d862002ad5_review-avatar-7.webp', dest: 'public/images/review-avatar-7.webp' },
  { url: CDN + '6821a59ae3bfe30071342563_a58bf43dbdefd959ee2d2aad5919d526_review-avatar-8.webp', dest: 'public/images/review-avatar-8.webp' },
  { url: CDN + '6821a59ae3bfe3007134255e_acd46e41ce5a651ff232bafe5add3865_verefication-r.webp', dest: 'public/images/verification-badge.webp' },
  // Footer
  { url: CDN + '6821a59ae3bfe30071342581_0c88a0c88dc7c3780fb40d7e856ef646_footer-logo.png', dest: 'public/images/footer-logo.png' },
];

async function download(url, dest) {
  mkdirSync(path.dirname(dest), { recursive: true });
  const res = await fetch(url);
  if (!res.ok) { console.error(`FAIL ${url} → ${res.status}`); return; }
  await pipeline(res.body, createWriteStream(dest));
  console.log(`OK  ${dest}`);
}

async function batchDownload(items, concurrency = 4) {
  for (let i = 0; i < items.length; i += concurrency) {
    await Promise.allSettled(items.slice(i, i + concurrency).map(({ url, dest }) => download(url, dest)));
  }
}

const all = [...fonts, ...favicons, ...images];
console.log(`Downloading ${all.length} assets...`);
await batchDownload(all, 4);
console.log('Done.');
