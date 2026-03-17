import Card from '../../components/ui/Card'
import { teamMembers } from '../../data/team'
import { useI18n } from '../../providers/I18nProvider'

function AboutPage() {
  const { t } = useI18n()

  return (
    <div className="space-y-6">
      <section className="rounded-[32px] bg-[linear-gradient(135deg,#163a2c_0%,#27533d_100%)] px-6 py-8 text-white md:px-8 md:py-10">
        <p className="text-sm uppercase tracking-[0.22em] text-white/70">{t('common.company')}</p>
        <h2 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight">{t('about.title')}</h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-white/80">{t('about.subtitle')}</p>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <h3 className="text-2xl font-semibold text-[var(--text-primary)]">{t('about.whatIs')}</h3>
          <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">{t('about.whatIsCopy')}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-[#f4f7f1] p-4"><p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">IoT</p><p className="mt-2 text-sm leading-6 text-[var(--text-primary)]">Microcontrollers, ownership-scoped devices, and live telemetry streams.</p></div>
            <div className="rounded-2xl bg-[#f4f7f1] p-4"><p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">AI / LLM</p><p className="mt-2 text-sm leading-6 text-[var(--text-primary)]">Latest analysis summaries, problem statements, and guided interventions.</p></div>
          </div>
        </Card>
        <div className="grid gap-6">
          <Card>
            <h3 className="text-xl font-semibold text-[var(--text-primary)]">{t('about.mission')}</h3>
            <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">{t('about.missionCopy')}</p>
          </Card>
          <Card>
            <h3 className="text-xl font-semibold text-[var(--text-primary)]">{t('about.vision')}</h3>
            <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">{t('about.visionCopy')}</p>
          </Card>
          <Card>
            <h3 className="text-xl font-semibold text-[var(--text-primary)]">{t('about.values')}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {[t('about.valueOne'), t('about.valueTwo'), t('about.valueThree'), t('about.valueFour')].map((value) => <span key={value} className="rounded-full bg-[#eef4ec] px-3 py-2 text-sm text-[#365640]">{value}</span>)}
            </div>
          </Card>
        </div>
      </div>

      <Card>
        <h3 className="text-2xl font-semibold text-[var(--text-primary)]">{t('about.companyTitle')}</h3>
        <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">{t('about.companyCopy')}</p>
      </Card>

      <Card>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold text-[var(--text-primary)]">{t('about.leadership')}</h3>
            <p className="mt-2 text-sm text-[var(--text-muted)]">{t('about.leadershipCopy')}</p>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {teamMembers.map((member) => (
            <div key={member.role} className="rounded-[28px] border border-[var(--border-soft)] bg-[#fafcf9] p-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e7f0e7] text-lg font-semibold text-[#365640]">{member.name.charAt(0)}</div>
              <h4 className="mt-4 text-lg font-semibold text-[var(--text-primary)]">{member.name}</h4>
              <p className="mt-1 text-sm text-[#4a6750]">{member.role}</p>
              <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">{member.bio}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {member.links.map((link) => <a key={link.label} href={link.href} className="rounded-full bg-white px-3 py-1 text-sm font-medium text-[var(--bg-sidebar)] ring-1 ring-[var(--border-soft)]">{link.label}</a>)}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default AboutPage
