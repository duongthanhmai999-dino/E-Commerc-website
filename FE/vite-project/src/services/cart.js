import axios from 'axios';

export const HandleAddproduct = (id) => {
  axios.post('http://localhost:3000/api/cart', {
    productId: id,
    quantity: 1
  })
  .then((res) => {
    if (res.data.success) {
      alert(`🎉 ĂN MỪNG: ${res.data.message}`);
    }
  }) .catch((error) => {
    alert(`❌ THẤT BẠI: Không kết nối được với server Backend rồi bạn ơi!`);
    console.log("Chi tiết lỗi rác của máy tính:", error.message);
  });
}
