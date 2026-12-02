// Data fixture chung cho cả 3 option (70% invariant). KHÔNG sửa riêng cho từng option.
window.FX = {
  balance: 2350000,
  task: 'Trả Minh phần tiền cơm trưa của bạn.',
  message: {
    from: 'Minh (nhóm dự án)',
    time: '19:42',
    text: 'Tiền cơm trưa nay hết 340k nha mọi người, chia 4 mỗi người 85k. STK mình: Techcombank 1903 6688 2024 – NGUYEN DUC MINH. Cảm ơn cả nhà 😄'
  },
  // Người nhận đã lưu trong ví + người nhận mới (chỉ có trong tin nhắn)
  people: {
    newMinh: { id: 'newMinh', holder: 'NGUYEN DUC MINH', display: 'Nguyễn Đức Minh', bank: 'Techcombank', acct: '190366882024', saved: false, last: null },
    oldMinh: { id: 'oldMinh', holder: 'LE VAN MINH', display: 'Lê Văn Minh', bank: 'Vietcombank', acct: '0071005512', saved: true, last: '3 ngày trước · 120.000đ “tiền gửi xe”' },
    me:      { id: 'me', holder: 'PHAM THI HONG', display: 'Mẹ', bank: 'BIDV', acct: '21510000021', saved: true, last: '1 tuần trước' },
    ha:      { id: 'ha', holder: 'TRAN THU HA', display: 'Trần Thu Hà', bank: 'MB', acct: '0968127788', saved: true, last: '2 tuần trước' }
  },
  saved: ['oldMinh', 'me', 'ha'],
  banks: ['Techcombank', 'Vietcombank', 'BIDV', 'MB', 'VietinBank', 'ACB', 'TPBank'],
  expected: { person: 'newMinh', amount: 85000 }
};
