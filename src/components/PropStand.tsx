import { Sparkles, AlertTriangle } from 'lucide-react'
import { useGameStore } from '@/store/useGameStore'

export default function PropStand() {
  const {
    props,
    currentBranch,
    performanceActive,
    currentInterruption,
    usedPropsThisPerformance,
    propImmersionBonus,
  } = useGameStore()
  const applyProp = useGameStore((s) => s.useProp)

  const availableProps = props.filter((p) => p.stock > 0)
  const usedIds = usedPropsThisPerformance.map((u) => u.propId)

  const isMatch = (propTags: string[], branchTags: string[]) => {
    return propTags.some((t) => branchTags.includes(t))
  }

  if (!performanceActive) {
    return (
      <div className="scroll-panel">
        <h2 className="text-2xl font-brush text-sandal mb-2 flex items-center gap-2">
          <Sparkles className="w-6 h-6" /> 道具台
        </h2>
        <div className="text-center py-8 text-ink-light">
          <div className="text-5xl mb-3">🎭</div>
          <p className="font-song">开讲后可在此使用道具</p>
          <p className="text-xs mt-2">道具贴合故事标签可提升沉浸感</p>
        </div>
      </div>
    )
  }

  return (
    <div className="scroll-panel">
      <h2 className="text-2xl font-brush text-sandal mb-2 flex items-center gap-2">
        <Sparkles className="w-6 h-6" /> 道具台
      </h2>

      <div className="flex items-center justify-between mb-3">
        <p className="text-xs text-ink-light">
          点击道具临场使用，本场已获沉浸加成：
          <span className="font-bold text-tea ml-1">+{propImmersionBonus}</span>
        </p>
      </div>

      {availableProps.length === 0 ? (
        <div className="text-center py-6 text-ink-light">
          <div className="text-3xl mb-2">📦</div>
          <p className="text-sm font-song">暂无可用道具</p>
          <p className="text-xs mt-1">请在白天采购道具</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {availableProps.map((p) => {
            const used = usedIds.includes(p.id)
            const matched = currentBranch ? isMatch(p.tags, currentBranch.tags) : false
            const isRare = p.rarity === '稀有'
            const disabled = used || !!currentInterruption

            return (
              <button
                key={p.id}
                onClick={() => !disabled && applyProp(p.id)}
                disabled={disabled}
                className={`relative p-3 rounded-xl border-2 transition-all text-left
                  ${disabled
                    ? 'opacity-50 cursor-not-allowed bg-paper-dark/30 border-sandal/20'
                    : 'hover:-translate-y-1 cursor-pointer bg-paper hover:bg-gold/10 border-sandal/30 hover:border-gold'
                  }
                  ${isRare && !disabled ? 'border-gold/60 bg-gold/5' : ''}
                `}
              >
                {isRare && (
                  <span className="absolute -top-1.5 -right-1.5 text-[10px] px-1.5 py-0.5 rounded bg-gold text-white font-bold shadow">
                    稀有
                  </span>
                )}
                {used && (
                  <span className="absolute inset-0 flex items-center justify-center bg-ink/60 rounded-xl text-white font-song text-sm">
                    已使用
                  </span>
                )}
                <div className="text-3xl mb-1">{p.emoji}</div>
                <div className="font-song font-semibold text-sm text-ink">{p.name}</div>
                <div className="text-[10px] text-ink-light mt-1">
                  库存 {p.stock} · 沉浸 +{p.immersionBonus}
                </div>
                <div className="flex flex-wrap gap-0.5 mt-1.5">
                  {p.tags.slice(0, 2).map((t) => {
                    const tagMatch = currentBranch?.tags.includes(t)
                    return (
                      <span
                        key={t}
                        className={`text-[9px] px-1 py-0.5 rounded
                          ${tagMatch
                            ? 'bg-tea/30 text-tea border border-tea/40'
                            : 'bg-sandal/20 text-sandal/70 border border-sandal/30'
                          }
                        `}
                      >
                        #{t}
                      </span>
                    )
                  })}
                </div>
                <div className="mt-2 flex items-center gap-1">
                  {matched ? (
                    <>
                      <Sparkles className="w-3 h-3 text-tea" />
                      <span className="text-[10px] text-tea font-medium">贴合标签</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-3 h-3 text-cinnabar" />
                      <span className="text-[10px] text-cinnabar">可能挑刺</span>
                    </>
                  )}
                </div>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
