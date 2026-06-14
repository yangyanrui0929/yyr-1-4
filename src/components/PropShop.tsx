import { useState } from 'react'
import { Plus, Minus, Package } from 'lucide-react'
import { useGameStore } from '@/store/useGameStore'

export default function PropShop() {
  const { props, gold, buyProp } = useGameStore()
  const [qtys, setQtys] = useState<Record<string, number>>({})

  const setQty = (id: string, v: number) =>
    setQtys((q) => ({ ...q, [id]: Math.max(0, Math.min(3, v)) }))

  const handleBuy = (id: string) => {
    const q = qtys[id] || 0
    if (q > 0) buyProp(id, q)
    setQty(id, 0)
  }

  return (
    <div className="scroll-panel">
      <h2 className="text-2xl font-brush text-sandal mb-2 flex items-center gap-2">
        <Package className="w-6 h-6" /> 道具采购
      </h2>
      <p className="text-sm text-ink-light mb-4">采购说书道具，夜晚开讲时可临场使用。贴合故事标签可提升沉浸感，稀有道具还能触发隐藏插话！</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {props.map((p) => {
          const q = qtys[p.id] || 0
          const totalCost = p.cost * q
          const canBuy = gold >= totalCost && q > 0 && p.stock < p.maxStock
          const stockPct = (p.stock / p.maxStock) * 100
          const isRare = p.rarity === '稀有'
          return (
            <div
              key={p.id}
              className={`card-ancient ${isRare ? 'border-2 border-gold/60 bg-gold/5' : ''}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{p.emoji}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-song font-semibold text-ink">{p.name}</span>
                        {isRare && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-gold/30 text-gold font-bold border border-gold/40">
                            稀有
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-ink-light">
                        进价 {p.cost}文 · 沉浸 +{p.immersionBonus}
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-ink-light mt-2 leading-relaxed">
                    {p.description}
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] px-1.5 py-0.5 rounded bg-sandal/20 text-sandal border border-sandal/30"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-2">
                    <div className="flex justify-between text-xs text-ink-light mb-1">
                      <span>库存</span>
                      <span>{p.stock} / {p.maxStock}</span>
                    </div>
                    <div className="h-2 bg-paper-dark rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          stockPct < 20 ? 'bg-cinnabar' : stockPct < 50 ? 'bg-gold' : 'bg-tea'
                        }`}
                        style={{ width: `${stockPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-3 pt-3 border-t border-sandal/20">
                <div className="flex items-center gap-1 bg-paper-dark rounded-full px-1">
                  <button
                    onClick={() => setQty(p.id, q - 1)}
                    className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-sandal/20 text-sandal"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-song font-semibold">{q}</span>
                  <button
                    onClick={() => setQty(p.id, q + 1)}
                    className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-sandal/20 text-sandal"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-right">
                  {q > 0 && (
                    <div className="text-xs text-ink-light">合计 {totalCost} 文</div>
                  )}
                  <button
                    onClick={() => handleBuy(p.id)}
                    disabled={!canBuy}
                    className="btn-gold text-sm py-1.5 px-3 mt-1"
                  >
                    采购
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
