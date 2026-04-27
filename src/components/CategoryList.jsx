import { Grid, Scissors, Play, Bot, Palette, Rocket, Sparkles } from 'lucide-react'

const categoryIcons = {
  'Tất cả': Grid,
  'CapCut': Scissors,
  'Cursor': Play,
  'GPT': Bot,
  'Canva': Palette,
  'Grok': Rocket,
  'Gemini': Sparkles,
}

function CategoryList({ categories, selectedCategory, onSelectCategory }) {
  const allCategories = [{ id: 0, name: 'Tất cả', icon: '🔲', color: '#0F2A6B' }, ...categories]

  return (
    <div className="mb-12">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center md:text-left">
        Danh mục sản phẩm
      </h2>
      <div className="flex flex-wrap gap-3 justify-center md:justify-start">
        {allCategories.map((category) => {
          const IconComponent = categoryIcons[category.name] || Grid
          const isActive = selectedCategory === category.name
          const categoryColor = category.color || '#0F2A6B'
          const hasImageIcon = category.icon && (category.icon.startsWith('http') || category.icon.startsWith('data:image'))

          return (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.name)}
              className={`group flex flex-col items-center space-y-3 px-6 py-4 rounded-2xl transition-all duration-300 ${
                isActive
                  ? 'text-white shadow-xl scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200 hover:border-gray-300 hover:shadow-lg hover:-translate-y-1'
              }`}
              style={isActive ? { background: `linear-gradient(to bottom right, ${categoryColor}, ${categoryColor}dd)` } : {}}
            >
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 overflow-hidden ${
                  isActive ? 'bg-white/20' : 'bg-gradient-to-br from-gray-100 to-gray-200'
                }`}
                style={!isActive ? { background: `linear-gradient(to bottom right, ${categoryColor}22, ${categoryColor}11)` } : {}}
              >
                {hasImageIcon ? (
                  <img src={category.icon} alt={category.name} className="w-full h-full object-cover" />
                ) : category.icon && !categoryIcons[category.name] ? (
                  <span className="text-2xl">{category.icon}</span>
                ) : (
                  <IconComponent className={`w-7 h-7 ${isActive ? 'text-white' : ''}`} style={!isActive ? { color: categoryColor } : {}} />
                )}
              </div>
              <span className="font-semibold text-sm whitespace-nowrap">{category.name}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default CategoryList
