"use client"

import React from 'react'
import { useParams, useRouter } from 'next/navigation'
import { getStudentsByCourse } from '../../../services/students'
import './page.css'

export default function CourseDetailDynamicPage(){
  const params = useParams()
  const router = useRouter()
  const courseId = params?.courseId || 'react-1'

  const enrolled = getStudentsByCourse(courseId)
  const courseTitle = enrolled.length ? enrolled[0].course : 'Chi tiết khóa học'

  return (
    <div className="gvc-create-root">
      <div className="gvc-steps">
        <div className="gvc-steps-heading">
          <div className="gvc-steps-title">{courseTitle}</div>
          <div className="gvc-steps-desc">Quản lý thông tin và học viên của khóa học</div>
        </div>
        <div className="gvc-progress is-step2" />
      </div>

      <div style={{marginTop:16}}>
        <section className="gvc-card">
          <div className="gvc-card-header">
            <div className="gvc-card-icon blue" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6.5c1-.8 2.6-1.3 4.5-1.3S11 5.7 12 6.5v11c-1-.8-2.6-1.3-4.5-1.3S4 16.7 3 17.5v-11zm9 0c1-.8 2.6-1.3 4.5-1.3S19.9 5.7 21 6.5v11c-1-.8-2.6-1.3-4.5-1.3S13 16.7 12 17.5v-11z" />
              </svg>
            </div>
            <div className="gvc-card-title">Học viên đã đăng ký — {courseTitle}</div>
          </div>
          <div style={{padding:16}}>
            {enrolled.length === 0 ? (
              <div className="gvc-hint">Chưa có học viên đăng ký</div>
            ) : (
              <ul>
                {enrolled.map(s => (
                  <li key={s.id} style={{padding:'8px 0', borderBottom:'1px dashed #eee'}}>
                    <div style={{display:'flex', alignItems:'center', gap:12}}>
                      <div style={{width:36,height:36,borderRadius:9999,background:'#eee',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700}}>{s.name.charAt(0)}</div>
                      <div>
                        <div style={{fontWeight:700}}>{s.name}</div>
                        <div style={{fontSize:12,color:'#6b7280'}}>{s.email}</div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
