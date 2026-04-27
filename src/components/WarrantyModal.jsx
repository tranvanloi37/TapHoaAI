import { X } from 'lucide-react'

function WarrantyModal({ isOpen, onClose, content }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Chính sách bảo hành</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-all duration-200"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(80vh-80px)]">
          <div className="prose prose-sm max-w-none">
            {content.split('\n').map((line, index) => {
              if (line.startsWith('# ')) {
                return <h1 key={index} className="text-2xl font-bold text-gray-900 mb-4">{line.substring(2)}</h1>
              } else if (line.startsWith('## ')) {
                return <h2 key={index} className="text-xl font-bold text-gray-900 mt-6 mb-3">{line.substring(3)}</h2>
              } else if (line.startsWith('- ')) {
                return <li key={index} className="text-gray-700 ml-4">{line.substring(2)}</li>
              } else if (line.trim() === '') {
                return <br key={index} />
              } else {
                return <p key={index} className="text-gray-700 mb-2">{line}</p>
              }
            })}
          </div>
        </div>

        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            className="w-full px-6 py-3 bg-gradient-to-r from-navy-900 to-navy-700 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-semibold"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  )
}

export default WarrantyModal
