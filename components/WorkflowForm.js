// components/WorkflowForm.js
export default function WorkflowForm({ workflow, formData, onChange }) {
  if (!workflow.inputs || workflow.inputs.length === 0) {
    return (
      <div className="bg-white rounded-xl p-5 border border-gray-200 mt-2 text-gray-600">
        This workflow needs no additional data. Just press "Run Workflow".
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-5 border border-gray-200 mt-2 space-y-4">
      {workflow.inputs.map(input => (
        <div key={input.key} className="flex flex-col">
          <label htmlFor={input.key} className="text-sm font-medium text-gray-700 mb-1">
            {input.label} {input.required && <span className="text-red-500">*</span>}
          </label>
          {input.type === 'textarea' ? (
            <textarea
              id={input.key}
              rows={3}
              value={formData[input.key] || ''}
              onChange={(e) => onChange(input.key, e.target.value)}
              required={input.required}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          ) : (
            <input
              id={input.key}
              type={input.type || 'text'}
              value={formData[input.key] || ''}
              onChange={(e) => onChange(input.key, e.target.value)}
              required={input.required}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          )}
        </div>
      ))}
    </div>
  );
}