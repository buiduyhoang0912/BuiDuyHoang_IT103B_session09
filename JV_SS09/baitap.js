let names = ["Macbook Pro", "iPhone 15", "Chuột Logitech", "Bàn phím cơ", "Tai nghe Sony"];
let prices = [2000, 1200, 25, 150, 450];
let stocks = [5, 10, 0, 15, 8];

function quanlykho() {
    let choice;   
    do {
        choice = prompt(`
        --- MENU QUẢN LÝ KHO ---
        1. Lọc sản phẩm cao cấp (>500)
        2. Kiểm định dữ liệu (Hết hàng/Giá sàn)
        3. Phân tích vốn hóa (Tổng tài sản)
        4. Chiến dịch chiết khấu (Giảm 10%)
        5. Truy vấn sản phẩm theo từ khóa
        6. Báo cáo tình trạng tồn kho
        7. Thoát
        Lựa chọn của bạn (1-7):`);

        switch (choice) {
            case "1": 
                let vip = names.filter(function(_, index) {
                    return prices[index] > 500;
                });
                alert("Sản phẩm giá cao (>500):\n" + 
                    (vip.length ? vip.join(", ") : "Không có"));
                break;

            case "2": 
                let check = stocks.some(function(s) {
                    return s === 0;
                });
                let all = prices.every(function(p) {
                    return p > 100;
                });
                alert(`Kết quả kiểm định:
- Có sản phẩm hết hàng: ${check ? "ĐÚNG" : "KHÔNG"}
- Tất cả đạt giá sàn (>100): ${all ? "ĐÚNG" : "SAI"}`);
                break;

            case "3":
                let sum = prices.reduce(function(acc, currPrice, index) {
                    return acc + (currPrice * stocks[index]);
                }, 0);
                alert(`Tổng giá trị tài sản trong kho: $${sum.toLocaleString()}`);
                break;

            case "4": 
                prices = prices.map(function(p) {
                    return p * 0.9;
                });
                alert("Đã cập nhật giảm giá 10% cho toàn bộ sản phẩm!");
                break;

            case "5": 
                let timkiem = prompt("Nhập từ khóa tìm kiếm:");
                if (!timkiem) break;
                timkiem = timkiem.toLowerCase();
                let results = names.filter(function(n) {
                    return n.toLowerCase().includes(timkiem);
                });
                let ketqua = `Kết quả cho từ khóa "${timkiem}":\n`;
                if (results.length > 0) {
                    results.forEach(function(name) {
                        let idx = names.indexOf(name);
                        ketqua += `- ${name}: $${prices[idx]} (Còn ${stocks[idx]})\n`;
                    });
                } else {
                    ketqua += "Không tìm thấy sản phẩm phù hợp.";
                }
                alert(ketqua);
                break;

            case "6": 
                let hangton = names.map(function(name, index) {
                    let status = stocks[index] > 0 ? "Còn hàng" : "Hết hàng";
                    return `${name} -> ${status} [Số lượng: ${stocks[index]}]`;
                });
                alert("BÁO CÁO CHI TIẾT:\n" + hangton.join("\n"));
                break;

            case "7":
                alert("Hệ thống đang đóng. Tạm biệt!");
                break;
            default:
                if (choice !== null) alert("Lựa chọn không hợp lệ!");
        }
    } while (choice !== "7" && choice !== null);
}
quanlykho();