/* config.js - cấu hình dễ chỉnh
   Nếu anh có iframe embed chính xác từ Google Maps (Share > Embed a map),
   paste src vào mapEmbed. Nếu không, mapEmbed để trống và script sẽ
   hiển thị một bản đồ tìm kiếm bằng mapUrl.
*/
const WEDDING_CONFIG = {
  groomName: "Hữu Cảnh  ",
  brideName: "Thu Hương ",

  weddingDate: "11/30/2025  09:00:00",
  location: " Tại địa chỉ: Tân ước, Thanh Oai, Hà Nội",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://maps.app.goo.gl/9b885wyKj8zPw25o9",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5229.368887796292!2d105.8036637!3d20.8308657!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135b35e6a27711d%3A0x6e27e366f0fef4cc!2zVHJpIEzhu4UsIFTDom4gxrDhu5tjLCBUaGFuaCBPYWksIEjDoCBO4buZaQ!5e1!3m2!1svi!2s!4v1762448366292!5m2!1svi!2s",

  heroImage: "assets/hero-cover.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/MLy1we_F2io",

  gallery: [
    {src:"assets/g1.jpg"},
    {src:"assets/g2.jpg"},
    {src:"assets/g3.jpg"},
    {src:"assets/g4.jpg"},
    {src:"assets/g5.jpg"},
    {src:"assets/g6.jpg"},
    {src:"assets/g7.jpg"},
    {src:"assets/g8.jpg"},
    {src:"assets/g9.jpg"},
    {src:"assets/g10.jpg"},
	{src:"assets/g11.jpg"},
    {src:"assets/g12.jpg"},
    {src:"assets/g13.jpg"},
    {src:"assets/g14.jpg"},
	{src:"assets/g15.jpg"},
    {src:"assets/g16.jpg"}
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: " Hữu Cảnh",
      parents: "Bố: Nguyễn Hữu Thanh<br>Mẹ: Phạm Thị Phương",
      address: "Địa chỉ: thôn Tri Lễ, xã Dân Hoà, huyện Thanh Oai, thành phố Hà Nội"
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: " Thu Hương",
      parents: "Bố: Bùi Văn Tuấn<br>Mẹ: Bùi Thị Làn",
      address: "Địa chỉ:Xóm Tre, xã Nhân Nghĩa, huyện Lạc Sơn, tỉnh Phú Thọ "
    }
  },

  qr: [
    {src: "assets/QR01.jpg", title: "BUI THU HUONG ", info: "Chân thành cảm ơn"},
    {src: "assets/QR02.jpg", title: "NGUYEN HUU CANH", info: "Chân thành cảm ơn"}
  ],
};
