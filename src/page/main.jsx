import { siteUrl } from '../utils/site-url.js'
import { useState } from 'react'
import Hero from '../components/hero.jsx'
import Footer from '../components/footer.jsx'
import { featuredProjects, getProjectGroup } from '../data/projects.js'
import { projectImageUrl } from '../utils/project-image.js'
import { newsPosts } from '../data/news.js'
import './main.css'

// 원본 사진이 준비되면 아래 임시 이미지 경로를 교체합니다.
const assets = {
  battery: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=85',
  factory: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=1000&q=85',
}

// 시안의 임시 데이터. 실제 소식/API 연동 시 교체합니다.
const news = newsPosts.slice(0, 4).map(post => ({ ...post, date: post.displayDate }))

function Arrow() {
  return <svg className="arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

function FeaturedProjects() {
  const [index, setIndex] = useState(0)
  const project = featuredProjects[index]
  const cover = project?.slides[0]
  const photo = cover && projectImageUrl(cover.file)

  return <section className="projects-section" id="projects" aria-labelledby="projects-title">
    <div className="container">
      <p className="eyebrow">PROJECTS</p>
      <div className="home-project-heading">
        <h2 id="projects-title">그린베이스 프로젝트</h2>
        <a className="text-link" href={siteUrl('/project#project-list')}>전체 보기 <Arrow /></a>
      </div>
      {project && <div className="project-layout">
        <div className="project-copy">
          <div className="project-story" aria-live="polite" aria-atomic="true">
            <div className="project-story-titles">
              {featuredProjects.map((item, i) => <div className="project-story-panel" key={item.id} aria-hidden={i !== index}>
                <p className="project-count">
                  {String(i + 1).padStart(2, '0')} / {String(featuredProjects.length).padStart(2, '0')}
                  <span>{getProjectGroup(item.groupId).category}</span>
                </p>
                <h3>{item.title}</h3>
              </div>)}
            </div>
            <div className="project-story-details">
              {featuredProjects.map((item, i) => <div className="project-story-panel" key={item.id} aria-hidden={i !== index}>
                <p className="project-description">{item.lead}</p>
                <p className="home-project-meta">{item.client} · {item.period}</p>
              </div>)}
            </div>
          </div>
          <div className="project-actions">
            <a className="text-link" href={siteUrl(`/project/${project.id}`)}>프로젝트 상세 보기 <Arrow /></a>
            {featuredProjects.length > 1 && <div className="project-dots" role="group" aria-label="대표 프로젝트 선택">
              {featuredProjects.map((item, i) => <button
                key={item.id}
                type="button"
                aria-label={`${i + 1}. ${item.title}`}
                aria-pressed={index === i}
                title={item.title}
                onClick={() => setIndex(i)}
              />)}
            </div>}
          </div>
        </div>
        <figure className="home-project-figure">
          {photo && <img key={cover.file} className={cover.contain ? 'contain' : undefined}
            src={photo} alt={cover.title} loading="lazy" />}
          <figcaption><strong>{project.tile[0]}</strong><span>{project.tile[1]}</span></figcaption>
        </figure>
      </div>}
    </div>
  </section>
}

export default function MainPage() {
  const [tab, setTab] = useState('전체')

  return <>
    <Hero eyebrow="GREENBASE" title={<>A BATTERY DATA<br/>SPECIALIZED<br/>COMPANY</>} description="배터리 진단부터 에너지 관리까지">
      <a href={siteUrl('/companyInfo')} className="hero-button">회사소개 살펴보기 <Arrow/></a>
    </Hero>
    <main id="main-content">
      <section className="news-section" id="news" aria-labelledby="news-title"><div className="container news-layout"><div className="news-intro"><p className="eyebrow">NEWS</p><h2 id="news-title">그린베이스 소식</h2><p className="section-description">그린베이스의 새로운 소식을<br/>만나보세요</p><a className="text-link" href={siteUrl('/news')}>전체 보기 <Arrow/></a></div><div className="news-board"><div className="news-tabs" aria-label="소식 분류">{['전체', '기업소식'].map(label => <button key={label} className={tab === label ? 'active' : ''} aria-pressed={tab === label} onClick={() => setTab(label)}>{label}</button>)}</div><ul id="news-list" className="news-list">{news.filter(item => tab === '전체' || item.category === tab).map(item => <li key={item.id}><a href={siteUrl(`/news/${item.id}`)}><span className="news-category">{item.category}</span><strong>{item.title}</strong><time dateTime="2026-11-04">{item.date}</time><Arrow/></a></li>)}</ul></div></div></section>

      <section className="services-section" id="services" aria-labelledby="services-title"><div className="container"><p className="eyebrow">OUR SERVICES</p><h2 id="services-title">배터리와 에너지, 데이터를 연결하는 솔루션</h2><div className="featured-services">{[{ image: assets.battery, title: '에너지 및 배터리 관리', text: '전기차 배터리 진단 및 평가와 운영 관리' }, { image: assets.factory, title: '스마트 팩토리 및 산업 IoT', text: '현장 설비 및 센서 데이터 수집과 연동' }].map(service => <article className="service-photo-card" key={service.title}><img src={service.image} alt="" loading="lazy"/><div><h3>{service.title}</h3><p>{service.text}</p></div></article>)}</div><div className="small-services">{[['빅데이터 및 AI 분석', '시계열 분석 기반 이상 징후 조기 탐지'], ['모바일/웹 통합 솔루션', '관제부터 운영까지 하나의 화면으로'], ['환경 및 안전 관리', '환경 및 안전 센서 모니터링과 알림']].map(([title, description]) => <article className="service-small-card" key={title}><span className="service-icon" aria-hidden="true"/><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>

      <FeaturedProjects />
    </main>

    <Footer/>
  </>
}

