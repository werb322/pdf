import type { ResumeDTO } from '@/types/resume'
import { PROFICIENCY_LABELS } from '@/constants'

interface Props {
  resume: ResumeDTO
}

export function ModernTemplate({ resume }: Props) {
  const { profile, blocks, metadata } = resume
  const accent = metadata.accentColor
  const visibleBlocks = [...blocks].filter((b) => b.visible).sort((a, b) => a.order - b.order)

  // Split blocks: left column (skills, languages) and right column (rest)
  const leftTypes  = new Set(['SKILLS', 'LANGUAGES'])
  const leftBlocks  = visibleBlocks.filter((b) => leftTypes.has(b.blockData.type))
  const rightBlocks = visibleBlocks.filter((b) => !leftTypes.has(b.blockData.type))

  return (
    <div style={{ fontFamily: 'Inter, Arial, sans-serif', fontSize: '10px', lineHeight: 1.5,
      color: '#1a1a2e', display: 'table', width: '100%', tableLayout: 'fixed' }}>

      {/* Header full-width */}
      <div style={{ backgroundColor: accent, padding: '20px 24px', display: 'table', width: '100%' }}>
        <div style={{ display: 'table-row' }}>
          <div style={{ display: 'table-cell', verticalAlign: 'middle' }}>
            <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: '#fff', margin: 0 }}>
              {profile.fullName || 'Имя Фамилия'}
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '11px', margin: '4px 0 0' }}>
              {profile.jobTitle}
            </p>
            <div style={{ display: 'flex', gap: '14px', marginTop: '8px', fontSize: '9px', color: 'rgba(255,255,255,0.75)' }}>
              {profile.email    && <span>✉ {profile.email}</span>}
              {profile.phone    && <span>✆ {profile.phone}</span>}
              {profile.location && <span>⌖ {profile.location}</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Two-column body — using display:table for html2canvas compatibility */}
      <div style={{ display: 'table', width: '100%', tableLayout: 'fixed' }}>
        {/* Left column */}
        <div style={{ display: 'table-cell', width: '32%', verticalAlign: 'top',
          backgroundColor: '#f0f4ff', padding: '16px 12px', borderRight: '1px solid #ddd' }}>

          {profile.summary && (
            <div style={{ marginBottom: '14px' }}>
              <SectionHeader title="Обо мне" accent={accent} />
              <p style={{ fontSize: '9px', color: '#555', lineHeight: 1.6 }}>{profile.summary}</p>
            </div>
          )}

          {leftBlocks.map((block) => (
            <div key={block.id} style={{ marginBottom: '14px' }}>
              <SectionHeader title={getSectionTitle(block.blockData.type)} accent={accent} />
              <ModernBlockContent blockData={block.blockData} accent={accent} />
            </div>
          ))}
        </div>

        {/* Right column */}
        <div style={{ display: 'table-cell', width: '68%', verticalAlign: 'top', padding: '16px 20px' }}>
          {rightBlocks.map((block) => (
            <div key={block.id} style={{ marginBottom: '14px' }}>
              <SectionHeader title={getSectionTitle(block.blockData.type)} accent={accent} />
              <ModernBlockContent blockData={block.blockData} accent={accent} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function SectionHeader({ title, accent }: { title: string; accent: string }) {
  return (
    <div style={{ marginBottom: '6px', paddingBottom: '4px', borderBottom: `2px solid ${accent}` }}>
      <h2 style={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase',
        letterSpacing: '0.8px', color: accent, margin: 0 }}>
        {title}
      </h2>
    </div>
  )
}

function getSectionTitle(type: string): string {
  const map: Record<string, string> = {
    EXPERIENCE: 'Опыт работы', EDUCATION: 'Образование',
    SKILLS: 'Навыки', LANGUAGES: 'Языки',
    PROJECTS: 'Проекты', ACHIEVEMENTS: 'Достижения', CUSTOM: 'Дополнительно',
  }
  return map[type] ?? type
}

function ModernBlockContent({ blockData, accent }: { blockData: any; accent: string }) {
  switch (blockData.type) {
    case 'SKILLS':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          {blockData.items.map((item: any) => (
            <div key={item.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px' }}>
                <span style={{ fontSize: '9px', fontWeight: '500' }}>{item.name}</span>
                <span style={{ fontSize: '8px', color: '#888' }}>{item.level}/5</span>
              </div>
              <div style={{ height: '4px', backgroundColor: '#ddd', borderRadius: '2px' }}>
                <div style={{ height: '4px', width: `${(item.level / 5) * 100}%`,
                  backgroundColor: accent, borderRadius: '2px' }} />
              </div>
            </div>
          ))}
        </div>
      )

    case 'LANGUAGES':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {blockData.items.map((item: any) => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px' }}>
              <span style={{ fontWeight: '500' }}>{item.name}</span>
              <span style={{ color: '#888' }}>{PROFICIENCY_LABELS[item.proficiency] ?? item.proficiency}</span>
            </div>
          ))}
        </div>
      )

    case 'EXPERIENCE':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {blockData.items.map((item: any) => (
            <div key={item.id} style={{ paddingLeft: '8px', borderLeft: `3px solid ${accent}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '10px', fontWeight: 'bold' }}>{item.position}</span>
                <span style={{ fontSize: '8px', color: '#888' }}>
                  {item.startDate} — {item.endDate === 'present' ? 'н.в.' : item.endDate}
                </span>
              </div>
              <p style={{ margin: '1px 0', fontSize: '9px', color: accent, fontWeight: '600' }}>{item.company}</p>
              {item.description && <p style={{ margin: '3px 0 0', fontSize: '9px', color: '#555' }}>{item.description}</p>}
            </div>
          ))}
        </div>
      )

    case 'EDUCATION':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {blockData.items.map((item: any) => (
            <div key={item.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '10px', fontWeight: 'bold' }}>{item.degree}</span>
                <span style={{ fontSize: '8px', color: '#888' }}>{item.startDate}{item.endDate ? `–${item.endDate}` : ''}</span>
              </div>
              <p style={{ margin: '1px 0', fontSize: '9px', color: accent }}>{item.institution}</p>
              {item.field && <p style={{ fontSize: '8px', color: '#888' }}>{item.field}</p>}
            </div>
          ))}
        </div>
      )

    case 'PROJECTS':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {blockData.items.map((item: any) => (
            <div key={item.id}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                <span style={{ fontSize: '10px', fontWeight: 'bold' }}>{item.name}</span>
                {item.url && <span style={{ fontSize: '8px', color: accent }}>{item.url}</span>}
              </div>
              {item.description && <p style={{ margin: '2px 0', fontSize: '9px', color: '#555' }}>{item.description}</p>}
              {item.technologies?.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px', marginTop: '3px' }}>
                  {item.technologies.map((t: string, i: number) => (
                    <span key={i} style={{ fontSize: '8px', backgroundColor: `${accent}22`,
                      color: accent, borderRadius: '3px', padding: '1px 5px' }}>{t}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )

    case 'ACHIEVEMENTS':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          {blockData.items.map((item: any) => (
            <div key={item.id} style={{ display: 'flex', gap: '8px' }}>
              <span style={{ fontSize: '8px', color: '#888', minWidth: '52px' }}>{item.date}</span>
              <span style={{ fontSize: '9px', fontWeight: '500' }}>{item.title}</span>
            </div>
          ))}
        </div>
      )

    case 'CUSTOM':
      return (
        <p style={{ fontSize: '9px', color: '#444', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
          {blockData.data.content}
        </p>
      )

    default:
      return null
  }
}
