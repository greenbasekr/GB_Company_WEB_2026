import { useState } from 'react'
import Hero from '../components/hero.jsx'
import Footer from '../components/footer.jsx'
import { featuredProjects, getProjectGroup, governmentProjects, projectGroups, projectGroupSearch, projects } from '../data/projects.js'
import { projectImageUrl } from '../utils/project-image.js'
import { siteUrl } from '../utils/site-url.js'
import './project.css'

function ProjectCard({ project, groupId }) {
  const cover = project.slides[0]
  const photo = projectImageUrl(cover.file)
  const [metric, feature] = project.tile

  return <article className="project-gallery-card">
    <a href={siteUrl(`/project/${project.id}${projectGroupSearch(groupId)}`)}>
      <div className="project-gallery-image">
        {photo && <img className={cover.contain ? 'contain' : undefined} src={photo} alt="" loading="lazy" />}
        {project.featured && groupId !== 'featured' && <span className="project-featured-badge">대표</span>}
        <span className="project-card-english" lang="en">{project.englishTitle}</span>
        <div className="project-card-highlight"><strong>{metric}</strong><span>{feature}</span></div>
      </div>
      <p className="project-gallery-category">{getProjectGroup(project.groupId).category}</p>
      <h3>{project.title}</h3>
      <p className="project-card-meta">{project.client} · {project.period}</p>
    </a>
  </article>
}

function GovernmentProjects({ showHeading }) {
  const group = getProjectGroup('government')
  return <section className="project-government" aria-label={group.name}>
    {showHeading && <><h3>{group.name}</h3><p>{group.intro}</p></>}
    <div className="project-table-scroll" role="region" aria-label="지원과제 수행 내역" tabIndex={0}>
      <table>
        <thead><tr>{['기간', '과제', '주관·지원', '주요 내용'].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
        <tbody>{governmentProjects.map(([period, title, organization, description, ongoing]) => <tr key={title}>
          <td>{period}</td><th scope="row">{title}{ongoing && <span className="project-ongoing">진행 중</span>}</th>
          <td>{organization}</td><td>{description}</td>
        </tr>)}</tbody>
      </table>
    </div>
  </section>
}

export default function ProjectPage() {
  const [group, setGroup] = useState(() => getProjectGroup(new URLSearchParams(window.location.search).get('group')))
  const featured = group.id === 'featured'
  const visibleProjects = featured ? featuredProjects : projects.filter(project => project.groupId === group.id)

  function selectGroup(nextGroup) {
    window.history.replaceState(window.history.state, '', siteUrl(`/project${projectGroupSearch(nextGroup.id)}${location.hash}`))
    setGroup(nextGroup)
  }

  return <>
    <Hero
      eyebrow="GREENBASE / PROJECT"
      title={<>POWERING A<br />SUSTAINABLE<br />FUTURE</>}
      description="다양한 프로젝트를 통해 비전에 한 발 더 가까이 가고 있습니다"
    />
    <main id="main-content">
      <section className="project-list-section" id="project-list" aria-labelledby="project-list-title">
        <div className="container">
          <p className="eyebrow">PROJECT</p>
          <h2 id="project-list-title">그린베이스 프로젝트</h2>
          <div className="project-group-buttons" role="group" aria-label="프로젝트 분야">
            {projectGroups.map(item => <button key={item.id} type="button" aria-pressed={group.id === item.id}
              aria-controls="project-group-content" onClick={() => selectGroup(item)}>{item.name}</button>)}
          </div>
          <div id="project-group-content">
            <p className="project-group-intro" aria-live="polite">{group.intro}</p>
            {group.keywords.length > 0 && <ul className="project-keywords" aria-label="분야 키워드">
              {group.keywords.map(keyword => <li key={keyword}>{keyword}</li>)}
            </ul>}
            {visibleProjects.length > 0 && <div className="project-gallery">
              {visibleProjects.map(project => <ProjectCard key={project.id} project={project} groupId={group.id} />)}
            </div>}
            {(featured || group.id === 'government') && <GovernmentProjects showHeading={featured} />}
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </>
}
