import type { ResumeDTO } from '@/types/resume'
import { PROFICIENCY_LABELS } from '@/constants'

interface Props {
  resume: ResumeDTO
}

export function ClassicTemplate({ resume }: Props) {
  const { profile, blocks, metadata } = resume
  const accent = metadata.accentColor
  const visibleBlocks = [...blocks].filter((b) => b.visible).sort((a, b) => a.order - b.order)

  return (
    <div
      style={{ fontFamily: 'Georgia, serif', fontSize: '10px', lineHeight: 1.5, color: '#1a1a2e' }}
      className="bg-white w-full"
    >
      {/* Header */}
      <div style={{ padding: '20px 24px 16px', borderBottom: `3px solid ${accent}` }}>
        {profile.fullName && (
          <h1 style={{ fontSize: '22px', fontWeight: 'bold', margin: 0, color: '#1a1a2e' }}>
            {profile.fullName}
          </h1>
        )}
        {profile.jobTitle && (
          <p style={{ fontSize: '12px', color: accent, margin: '4px 0 0', fontWeight: 'bold' }}>
            {profile.jobTitle}
          </p>
        )}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '8px', fontSize: '9px', color: '#666' }}>
          {profile.email    && <span>✉ {profile.email}</span>}
          {profile.phone    && <span>✆ {profile.phone}</span>}
          {profile.location && <span>⌖ {profile.location}</span>}
        </div>
        {profile.summary && (
          <p style={{ marginTop: '10px', fontSize: '9px', color: '#444', lineHeight: 1.6 }}>
            {profile.summary}
          </p>
        )}
      </div>

      {/* Blocks */}
      <div style={{ padding: '0 24px 24px' }}>
        {visibleBlocks.map((block) => (
          <div key={block.id} style={{ marginTop: '16px' }}>
            {/* Section title */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <h2 style={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase',
                letterSpacing: '1px', color: accent, margin: 0 }}>
                {getSectionTitle(block.blockData.type)}
              </h2>
              <div style={{ flex: 1, height: '1px', backgroundColor: accent, opacity: 0.4 }} />
            </div>

            {/* Section content */}
            <BlockContent blockData={block.blockData} accent={accent} />
          </div>
        ))}
      </div>
    </div>
  )
}

function getSectionTitle(type: string): string {
  const map: Record<string, string> = {
    EXPERIENCE:   'Опыт работы',
    EDUCATION:    'Образование',
    SKILLS:       'Навыки',
    LANGUAGES:    'Языки',
    PROJECTS:     'Проекты',
    ACHIEVEMENTS: 'Достижения',
    CUSTOM:       'Дополнительно',
  }
  return map[type] ?? type
}

function BlockContent({ blockData, accent }: { blockData: any; accent: string }) {
  switch (blockData.type) {
    case 'EXPERIENCE':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {blockData.items.map((item: any) => (
            <div key={item.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: '10px', fontWeight: 'bold', color: '#1a1a2e' }}>{item.position}</span>
                <span style={{ fontSize: '9px', color: '#888' }}>
                  {item.startDate} — {item.endDate === 'present' ? 'по настоящее время' : item.endDate}
                </span>
              </div>
              <p style={{ margin: '1px 0', fontSize: '9px', color: accent, fontWeight: 'bold' }}>{item.company}</p>
              {item.description && (
                <p style={{ margin: '4px 0 0', fontSize: '9px', color: '#555', lineHeight: 1.5 }}>{item.description}</p>
              )}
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
                <span style={{ fontSize: '10px', fontWeight: 'bold' }}>{item.degree}{item.field ? ` · ${item.field}` : ''}</span>
                <span style={{ fontSize: '9px', color: '#888' }}>{item.startDate}{item.endDate ? ` — ${item.endDate}` : ''}</span>
              </div>
              <p style={{ margin: '1px 0', fontSize: '9px', color: accent }}>{item.institution}</p>
              {item.grade && <p style={{ fontSize: '9px', color: '#888' }}>Оценка: {item.grade}</p>}
            </div>
          ))}
        </div>
      )

    case 'SKILLS':
      return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {blockData.items.map((item: any) => (
            <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '4px',
              border: `1px solid ${accent}`, borderRadius: '12px', padding: '2px 8px' }}>
              <span style={{ fontSize: '9px', color: '#1a1a2e' }}>{item.name}</span>
              <div style={{ display: 'flex', gap: '2px' }}>
                {[1,2,3,4,5].map((n) => (
                  <div key={n} style={{ width: '6px', height: '6px', borderRadius: '50%',
                    backgroundColor: n <= item.level ? accent : '#ddd' }} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )

    case 'LANGUAGES':
      return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {blockData.items.map((item: any) => (
            <div key={item.id} style={{ fontSize: '9px' }}>
              <span style={{ fontWeight: 'bold', color: '#1a1a2e' }}>{item.name}</span>
              <span style={{ color: '#888' }}> — {PROFICIENCY_LABELS[item.proficiency] ?? item.proficiency}</span>
            </div>
          ))}
        </div>
      )

    case 'PROJECTS':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {blockData.items.map((item: any) => (
            <div key={item.id}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <span style={{ fontSize: '10px', fontWeight: 'bold' }}>{item.name}</span>
                {item.url && <span style={{ fontSize: '8px', color: accent }}>{item.url}</span>}
              </div>
              {item.description && <p style={{ margin: '2px 0', fontSize: '9px', color: '#555' }}>{item.description}</p>}
              {item.technologies?.length > 0 && (
                <p style={{ margin: '2px 0', fontSize: '8px', color: '#888' }}>
                  {item.technologies.join(' · ')}
                </p>
              )}
            </div>
          ))}
        </div>
      )

    case 'ACHIEVEMENTS':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {blockData.items.map((item: any) => (
            <div key={item.id} style={{ display: 'flex', gap: '8px' }}>
              <span style={{ fontSize: '9px', color: '#888', whiteSpace: 'nowrap' }}>{item.date}</span>
              <div>
                <span style={{ fontSize: '9px', fontWeight: 'bold' }}>{item.title}</span>
                {item.description && <p style={{ margin: '2px 0', fontSize: '9px', color: '#555' }}>{item.description}</p>}
              </div>
            </div>
          ))}
        </div>
      )

    case 'CUSTOM':
      return (
        <div>
          <p style={{ fontSize: '9px', color: '#444', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
            {blockData.data.content}
          </p>
        </div>
      )

    default:
      return null
  }
}
