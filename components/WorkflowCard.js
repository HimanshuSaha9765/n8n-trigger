// components/WorkflowCard.js
export default function WorkflowCard({ workflow, isSelected, onSelect }) {
  return (
    <div
      onClick={onSelect}
      className={`bg-white rounded-xl shadow-sm border p-5 cursor-pointer transition hover:shadow-md ${
        isSelected ? 'border-indigo-400 ring-2 ring-indigo-200' : 'border-gray-200'
      }`}
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-gray-800">{workflow.name}</h3>
          <p className="text-sm text-gray-500 mt-1">{workflow.description}</p>
        </div>
        <span className="text-gray-400 text-sm font-mono uppercase">{workflow.method}</span>
      </div>
    </div>
  );
}