import React, { useState } from 'react'
import './page.css'

const faqs = [
  'Làm thế nào để tạo khóa học mới?',
  'Làm thế nào để rút tiền?',
  'Tôi có thể thêm bao nhiêu bài học vào một khóa học?',
  'Làm thế nào để tương tác với học viên?',
  'Tỷ lệ chia sẻ doanh thu là bao nhiêu?',
  'Làm thế nào để tăng lượt đăng ký khóa học?'
]

export default function HotroPage() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div className="hotro-container">
      <h1 className="hotro-title">Trung tâm hỗ trợ</h1>

      <section className="faq-card">
        <h2>Câu hỏi thường gặp</h2>
        <div className="accordion">
          {faqs.map((q, i) => (
            <div key={i} className={`accordion-item ${openIndex === i ? 'open' : ''}`}>
              <button
                className="accordion-toggle"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
              >
                <span>{q}</span>
                <span className="chev">{openIndex === i ? '▴' : '▾'}</span>
              </button>
              <div className="accordion-panel">
                <p>
                  Đây là câu trả lời mẫu cho câu hỏi "{q}". Thêm nội dung chi tiết ở đây để giải đáp những
                  thắc mắc thường gặp từ giảng viên.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="contact-card">
        <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert('Gửi tin nhắn (demo)') }}>
          <div className="row">
            <div className="field">
              <label>Họ và tên*</label>
              <input type="text" placeholder="Nhập họ và tên" required />
            </div>
            <div className="field">
              <label>Email*</label>
              <input type="email" placeholder="Nhập địa chỉ email của bạn" required />
            </div>
          </div>

          <div className="field">
            <label>Tiêu đề*</label>
            <input type="text" placeholder="Nhập tiêu đề tin nhắn..." required />
          </div>

          <div className="field">
            <label>Nội dung*</label>
            <textarea placeholder="Mô tả chi tiết câu hỏi hoặc vấn đề của bạn..." rows={6} required />
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn">✈ Gửi tin nhắn</button>
          </div>
        </form>
      </section>
    </div>
  )
}
