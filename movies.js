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
    hero: true, yt: "Y-rmzh0PI3c", title: "Cosmos Laundromat: First Cycle", year: 2015, min: 12, genre: "Hoạt hình, Khoa học viễn tưởng, Hài kịch đen",
    desc: "Franck, một chú cừu buồn chán, gặp một người bán hàng kỳ lạ và được đề nghị những cuộc đời khác để thử.",
    credit: "“Cosmos Laundromat” © Blender Foundation, gooseberry.blender.org, CC BY 4.0"
  },
  {
    trailer: "0HwDE0HXbqc", teaser: "yBUI5HEu8NQ", title: "Love Untangled", year: 2025, min: 119, genre: "Tình cảm, Hài hước, Hài lãng mạn",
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
  {
    yt: "rbZ7BLfQrZE", title: "Burnout", year: 2023, min: 4, type: "le", genre: "Hoạt hình, Chính kịch, Tâm lý",
    desc: "Một nghệ sĩ, khi dồn toàn bộ năng lượng vào sự phát triển của tác phẩm nghệ thuật và hoàn toàn đắm chìm trong đó, cuối cùng lại bị chính điều ban đầu là nguồn cảm hứng của mình chi phối.",
    credit: "“Burnout” © Escena - Escuela de Animación y Artes creativas."
  },
  {
    trailer: "wl7uj7n7DoY", title: "The Body", year: 2026, runtime: "0 phút/tập", type: "bo", genre: "Kinh dị, Chính kịch, Tâm lý",
    desc: "Vào đêm Halloween năm 2004, một nhóm nữ sinh trường Công giáo tổ chức một bữa tiệc tại một tu viện bỏ hoang , uống thuốc lắc và thực hiện một nghi lễ giả thờ Satan, trong đó họ đùa cợt đề nghị hiến tế một trong những bạn cùng lớp làm vật hi sinh trinh nữ để giúp đội nhảy của họ giành được giải thưởng trong một cuộc thi. Sau khi cô gái rơi vào trạng thái hôn mê, những người khác bắt đầu trải nghiệm những gì họ tin là những ảo ảnh tiên tri về cô ấy, gây ra chứng cuồng loạn hàng loạt lan rộng khắp trường học và cộng đồng của họ.",
    credit: "“The Body” © Netflix."
  },
  {
    trailer: "SYF0MxHVAR0", teaser: "ErWfGyLp5h8", title: "The Great Flood", year: 2025, min: 108, type: "le", genre: "Khoa học viễn tưởng, Chính kịch, Sinh tồn",
    desc: "Một người mẹ và con trai đang vật lộn để sống sót sau khi một trận sóng thần nhấn chìm tòa nhà chung cư của họ.",
    credit: "“The Great Flood” © Netflix."
  },
  {
    trailer: "OJsERPNI3D0", teaser: "GiPePnmUR8I", title: "If Wishes Could Kill", year: 2026, runtime: "36-52 phút/tập", type: "bo", genre: "Siêu nhiên, Kinh dị, Bí ẩn",
    desc: "Tại trường trung học Seorin, một nhóm học sinh phát hiện ra Girigo, một ứng dụng di động tuyên bố có thể thực hiện điều ước của người dùng. Sau cái chết đột ngột của một bạn cùng lớp, họ phát hiện ra mối liên hệ giữa ứng dụng này và một loạt điềm báo siêu nhiên dự đoán cái chết của các học sinh khác. Yoo Se-ah, Lim Na-ri, Kim Geon-woo, Kang Ha-joon và Choi Hyeong-wook cố gắng ngăn chặn vòng luẩn quẩn của cái chết bằng cách điều tra nguồn gốc của ứng dụng.",
    credit: "“If Wishes Could Kill” © Netflix."
  },
  {
    trailer: "Sn2ZCxOxsN0", teaser: "Pv9aII3wd5c", title: "Dead-End Job", year: 2026, runtime: "33-44 phút/tập", type: "bo", genre: "Bí ẩn, Kinh dị, Giả tưởng",
    desc: "Hyuk-jun, một người đàn ông ngoài ba mươi tuổi, tình cờ gặp một công ty môi giới việc làm bí ẩn hứa hẹn công việc bán thời gian 'hoàn hảo' với mức lương cao gấp gần 50 lần bình thường. Tuyệt vọng muốn thoát khỏi khoản nợ ngày càng chồng chất, anh đăng ký công việc bí mật này. Điều bắt đầu như một cơ hội thoát khỏi khó khăn nhanh chóng biến thành cơn ác mộng, kéo anh vào một môi trường làm việc kinh hoàng, địa ngục với những điều anh chưa từng tưởng tượng.",
    credit: "“Dead-End Job” © Netflix."
  },
  {
    trailer: "v6KNnhkLnnY", teaser: "p8w-mvmIykc", title: "Doctor X: Mafia in White", year: 2026, runtime: "60 phút/tập", type: "bo", genre: "Y tế, Đen tối, Hài kịch đen",
    desc: "Gye Su-jeong là một bác sĩ phẫu thuật khẳng định giá trị của mình thông qua tài năng phẫu thuật trong một thế giới mà tham nhũng và quan liêu thống trị hệ thống y tế. Thường được gọi là 'con chó điên của phòng mổ', cô đảm nhận những ca bệnh tưởng chừng như không thể vượt qua và vạch trần nạn tham nhũng tại Trung tâm Y tế Seonam thuộc Đại học Guseo danh tiếng.",
    credit: "“Doctor X: Mafia in White” © Netflix."
  },
  {
    trailer: "LdezlX84py0", teaser: "eaoy7O0SCn0", title: "Teach You a Lesson", year: 2026, runtime: "52-72 phút/tập", type: "bo", genre: "Hành động, Học đường, Hài hước",
    desc: "Trước tình trạng bạo lực học đường gia tăng và uy tín của giảng viên suy giảm, chính phủ Hàn Quốc thành lập Cục Bảo vệ Quyền Giáo dục (ERPB) theo Luật Bảo vệ Quyền Giáo viên, do Bộ trưởng Giáo dục Choi Gang-seok đứng đầu. Cục này được trao quyền pháp lý sử dụng mọi biện pháp, bao gồm cả vũ lực và áp lực tâm lý, để kỷ luật cả học sinh và giáo viên, cũng như cải cách hệ thống giáo dục. Thanh tra Na Hwa-jin của ERPB được cử đến nhiều cơ sở giáo dục khác nhau để phá bỏ các hệ thống phân cấp do học sinh hư hỏng thiết lập và giải quyết nạn tham nhũng trong quản lý. Cùng với điều tra viên lập dị Im Han-rim và sĩ quan đam mê công nghệ Bong Geun-dae, Hwa-jin sử dụng quyền miễn trừ được nhà nước cho phép để vô hiệu hóa các băng đảng học đường và lập lại trật tự.",
    credit: "“Teach You a Lesson” © Netflix."
  },
  {
    trailer: "P0ElxnFyfXY", title: "100 Days of Deception", year: 2026, runtime: "70 phút/tập", type: "bo", genre: "Lịch sử, Hành động, Lãng mạn",
    desc: "Lee Ga-kyung, kẻ móc túi và lừa đảo tài giỏi nhất Gyeongseong, mơ ước kiếm đủ tiền để trốn khỏi Chōsen và bắt đầu cuộc sống mới ở Hoa Kỳ. Trước đây, cô không thấy tương lai nào khi ở lại Chōsen và từng nghĩ đến việc tự tử, nhưng đã từ bỏ ý định sau khi xem tin tức về việc xây dựng tòa nhà Empire State . Cô đồng ý làm thông dịch viên bí mật tại Chính phủ Nhật Bản tại Hàn Quốc trong 100 ngày thay mặt cho phong trào độc lập , hy vọng tổ chức này có thể giúp cô hiện thực hóa giấc mơ chuyển đến Mỹ, trong khi Đạo luật Nhập cư năm 1924 vẫn còn hiệu lực. Tại đó, cô gặp Sato Hideo, còn được biết đến với tên Kim Tae-woong, một thông dịch viên ưu tú và là con nuôi của Tổng thanh tra Sato Shinichi. Khi cả hai vướng vào những bí mật và lòng trung thành ngầm trong chính quyền thuộc địa, cuộc sống của họ giao nhau giữa hoạt động gián điệp, nguy hiểm và cuộc đấu tranh ngày càng lớn mạnh cho độc lập của Hàn Quốc.",
    credit: "“100 Days of Deception” © Netflix."
  },
  // <<< HẾT DANH SÁCH PHIM (dòng dưới là dấu đóng danh sách, đừng xóa) >>>
];

// Thông tin thêm cho từng phim (theo tên). Muốn sửa thì sửa ở đây hoặc ghi thẳng vào khối phim.
// Trường dùng được: country, quality ("HD" | "4K" | "8K"), type ("le" | "bo"), pop (số), added ("2026-11-30"),
// critic: { score: 8.1, source: "IMDb", url: "https://..." }  <- điểm từ trang uy tín, tự điền theo nguồn thật
const EXTRA = {
  "Sintel": { country: "Hà Lan", type: "le", score: 7.4 }, "Big Buck Bunny": { country: "Hà Lan", type: "le", score: 6.4 }, "Tears of Steel": { country: "Hà Lan", type: "le", score: 5.5 },
  "Tears of Steel - 4k version": { country: "Hà Lan", quality: "4K", type: "le" }, "Elephants Dream": { country: "Hà Lan", type: "le", score: 5.6 },
  "Cosmos Laundromat: First Cycle": { country: "Hà Lan", type: "le", score: 6.8 }, "Spring": { country: "Hà Lan", type: "le", score: 6.7 }, "OVERGROWN": { country: "Hà Lan", type: "le" },
  "SINGULARITY": { country: "Hà Lan", type: "le" }, "Love Untangled": { country: "Hàn Quốc", type: "le", score: 7.1 }, "When Life Gives You Tangerines": { country: "Hàn Quốc", type: "bo", score: 9.0 },
  "Opened": { country: "Thái Lan", type: "le", score: 5.8 }, "CEREAL!": { country: "Canada", type: "le" }, "The Body": { country: "Mỹ", type: "bo", score: 7.3 },
  "The Great Flood": { country: "Hàn Quốc", type: "le", score: 5.4 }, "If Wishes Could Kill": { country: "Hàn Quốc", type: "bo", score: 7.0 }, "Burnout": { country: "Mexico", type: "le", score: 6.5 },
  "Dead-End Job": { country: "Hàn Quốc", type: "bo", score: 6.9 }, "Doctor X: Mafia in White": { country: "Hàn Quốc", type: "bo", score: 7.5 }, "Teach You a Lesson": { country: "Hàn Quốc", type: "bo", score: 8.4 },
  "100 Days of Deception": { country: "Hàn Quốc", type: "bo", score: 8.8 }
};
