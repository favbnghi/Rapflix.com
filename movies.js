// =====================================================================
//  movies.js  –  DANH SÁCH PHIM (chỉ cần sửa file này khi thêm phim)
//
//  CÁCH THÊM PHIM: tìm dòng "THÊM PHIM MỚI" bên dưới, dán khối phim { ... },
//  vào ngay dưới dòng đó. Nhớ có dấu phẩy sau dấu } của khối.
//
//  "yt"      : link hoặc mã video YouTube của phim đầy đủ (mã luôn đúng 11 ký tự,
//              nằm ngay sau youtu.be/ hoặc v=, TRƯỚC dấu ? hay &si=)
//  "trailer" , "teaser": link hoặc mã video trailer, teaser (tùy chọn)
//  "hero: true"        : đặt phim làm ảnh bìa lớn ở trang chủ (chỉ một phim)
//  Phim đầu tiên có video sẽ làm ảnh bìa nếu không phim nào có hero.
// =====================================================================
const MOVIES = [
      // >>> THÊM PHIM MỚI: dán khối phim { ... }, vào NGAY DƯỚI dòng này (nhớ có dấu phẩy sau dấu }) <<<
      {
        hero: true, yt: "Y-rmzh0PI3c", title: "Cosmos Laundromat: First Cycle", year: 2015, min: 12, genre: "Hoạt hình, Khoa học viễn tưởng, Hài đen",
        desc: "Franck, một chú cừu buồn chán, gặp một người bán hàng kỳ lạ và được đề nghị những cuộc đời khác để thử.",
        credit: "“Cosmos Laundromat” © Blender Foundation, gooseberry.blender.org, CC BY 4.0"
      },
      {
        trailer: "0HwDE0HXbqc", teaser: "yBUI5HEu8NQ", title: "Love Untangled", year: 2025, min: 119, genre: "Tình cảm, Hài hước",
        desc: "Một thiếu niên đang yêu lên kế hoạch chinh phục chàng trai được ngưỡng mộ nhất trường bằng cách thay đổi mái tóc xoăn thành thẳng — cho đến khi một học sinh mới chuyển đến làm thay đổi mọi thứ.",
        credit: "“Love Untangled” © Netflix."
      },
      {
        yt: "eRsGyueVLvQ", title: "Sintel", year: 2010, min: 15, genre: "Giả tưởng, Phiêu lưu, Chính kịch",
        desc: "Một cô gái đơn độc lên đường tìm lại con rồng nhỏ mà cô từng cứu và nuôi nấng. Hành trình dẫn cô đến những vùng đất xa xôi và một sự thật đau lòng.",
        credit: "“Sintel” © Blender Foundation, durian.blender.org, CC BY 3.0"
      },
      {
        yt: "aqz-KE-bpKQ", title: "Big Buck Bunny", year: 2008, min: 10, genre: "Hoạt hình, Hài hước, Gia đình",
        desc: "Chú thỏ khổng lồ hiền lành bị ba con gặm nhấm tinh nghịch chọc phá. Khi chúng đi quá xa, chú quyết định dạy cho chúng một bài học.",
        credit: "“Big Buck Bunny” © Blender Foundation, peach.blender.org, CC BY 3.0"
      },
      {
        yt: "R6MlUcmOul8", title: "Tears of Steel", year: 2012, min: 12, genre: "Khoa học viễn tưởng, Hành động, Chính kịch",
        desc: "Một nhóm chiến binh và nhà khoa học tại Amsterdam cố gắng cứu thế giới khỏi đội quân robot bằng cách quay ngược về quá khứ.",
        credit: "“Tears of Steel” © Blender Foundation, mango.blender.org, CC BY 3.0"
      },
      {
        yt: "OHOpb2fS-cM", title: "Tears of Steel - 4k version", year: 2013, min: 12, genre: "Khoa học viễn tưởng, Hành động, Chính kịch",
        desc: "Một nhóm chiến binh và nhà khoa học tại Amsterdam cố gắng cứu thế giới khỏi đội quân robot bằng cách quay ngược về quá khứ.",
        credit: "“Tears of Steel - 4k version (in HD)” © Blender Foundation, ttearsofsteel.org, CC BY 3.0"
      },
      {
        yt: "TLkA0RELQ1g", title: "Elephants Dream", year: 2006, min: 11, genre: "Khoa học viễn tưởng, Hoạt hình",
        desc: "Hai nhân vật Proog và Emo khám phá một cỗ máy khổng lồ kỳ lạ. Bộ phim ngắn 3D đầu tiên được làm hoàn toàn bằng phần mềm mã nguồn mở.",
        credit: "“Elephants Dream” © Blender Foundation, orange.blender.org, CC BY 2.5"
      },
      {
        yt: "WhWc3b3KhnY", title: "Spring", year: 2019, min: 8, genre: "Giả tưởng, Hoạt hình, Phiêu lưu",
        desc: "Một cô bé chăn cừu cùng chú chó của mình đối mặt với các linh hồn cổ xưa để mùa xuân có thể trở lại.",
        credit: "“Spring” © Blender Foundation, cloud.blender.org/spring, CC BY 4.0"
      },
      {
        yt: "n6BvlDdH84E", trailer: "1pZcWrsqg5E", title: "Opened", year: 2022, min: 6, genre: "Hoạt hình, Hài hước, Kinh dị",
        desc: "Cậu bé nhân vật chính cực kỳ sợ và từ chối ăn rau. Trong trí tưởng tượng của cậu, những đĩa rau củ ở nhà lẫn ở căn-tin trường học biến thành những 'quái vật' đáng sợ đang rình rập và tấn công mình.",
        credit: "“Opened” © Nathanich Chanttharojwong, Standard YouTube License, All Rights Reserved"
      },
      {
        trailer: "39h7ZJbRcsw", title: "OVERGROWN", year: 2026, min: 0, genre: "Hoạt hình, Phiêu lưu, Sinh tồn",
        desc: "Xoay quanh hành trình sinh tồn của một cặp đôi gia đình kỳ lạ trong thế giới hoang dã mới. Cuộc phiêu lưu đưa họ vượt qua nhiều hiểm nguy, khám phá những điều kỳ diệu và trải qua sự thay đổi sâu sắc từ bên trong.",
        credit: "“OVERGROWN” © Blender Foundation, studio.blender.org, CC BY 4.0"
      },
      {
        yt: "l5OZu-IrXpw", title: "SINGULARITY", year: 2026, min: 7, genre: "Hoạt hình, Phiêu lưu, Giả tưởng",
        desc: "Lấy bối cảnh thuở sơ khai của vũ trụ khi các vì sao và thiên hà mới hình thành, một sinh vật vũ trụ nhỏ bé (Critter) bị mất đi ngôi nhà băng giá vì một hố đen khổng lồ. Cậu phải tìm đường lánh nạn cùng những sinh vật phát sáng khác dưới sự che chở của một thực thể vũ trụ khổng lồ giống sứa biển (The One).",
        credit: "“SINGULARITY” © Blender Foundation, studio.blender.org, CC BY 4.0"
      },
      {
        trailer: "4ECAaQkNAbc", teaser: "Ti5ymnPxSd0", title: "When Life Gives You Tangerines", year: 2025, runtime: "49–85 phút/tập", type: "bo", genre: "Lãng mạn, Đời sống, Chính kịch",
        desc: "Bộ phim kể về cuộc đời phiêu lưu và những thử thách của Ae-sun, một cô gái nghèo sinh ra ở Jeju năm 1951, mang ước mơ trở thành nhà thơ, và Gwan-sik, một chàng trai trẻ luôn trân trọng và yêu thương cô.",
        credit: "“When Life Gives You Tangerines” © Netflix."
      },
      {
        yt: "nCKwUB8EVbc", title: "CEREAL!", year: 2024, min: 2, type: "le", genre: "Hoạt hình, Hài hước, Giả tưởng",
        desc: "Xoay quanh câu chuyện một cô gái mua hộp ngũ cốc với mục đích tìm kiếm món quà tặng kèm là một chiếc nhẫn phép thuật bên trong.",
        credit: "“CEREAL!” © Xierra Cansino / Vancouver Film School."
      },
      // <<< HẾT DANH SÁCH PHIM (dòng dưới là dấu đóng danh sách, đừng xóa) >>>
];

// Thông tin thêm cho từng phim (theo tên). Muốn sửa thì sửa ở đây hoặc ghi thẳng vào khối phim.
// Trường dùng được: country, quality ("HD" | "4K" | "8K"), type ("le" | "bo"), pop (số), added ("2026-11-30"),
// critic: { score: 8.1, source: "IMDb", url: "https://..." }  <- điểm từ trang uy tín, tự điền theo nguồn thật
const EXTRA = {
  "Sintel": { country: "Hà Lan", type: "le" }, "Big Buck Bunny": { country: "Hà Lan", type: "le" }, "Tears of Steel": { country: "Hà Lan", type: "le" },
  "Tears of Steel - 4k version": { country: "Hà Lan", quality: "4K", type: "le" }, "Elephants Dream": { country: "Hà Lan", type: "le" },
  "Cosmos Laundromat: First Cycle": { country: "Hà Lan", type: "le" }, "Spring": { country: "Hà Lan", type: "le" },
  "OVERGROWN": { country: "Hà Lan", type: "le" }, "SINGULARITY": { country: "Hà Lan", type: "le" }, "Love Untangled": { country: "Hàn Quốc", type: "le" },
  "When Life Gives You Tangerines": { country: "Hàn Quốc", type: "bo" }, "Opened": { country: "Thái Lan", type: "le" },
  "CEREAL!": { country: "Canada", type: "le" },
};
