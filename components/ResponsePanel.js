// components/ResponsePanel.js
export default function ResponsePanel({ response }) {
  const { status, body, error } = response;

  // Determine color class for HTTP status
  let statusColor = 'text-gray-500';
  if (status) {
    if (status >= 200 && status < 300) statusColor = 'text-green-600';
    else if (status >= 300 && status < 400) statusColor = 'text-orange-500';
    else statusColor = 'text-red-600';
  }

  return (
    <div className="mt-6 bg-white rounded-xl border border-gray-200 p-5">
      <h2 className="text-xl font-bold text-gray-800 mb-3">Response</h2>

      {error ? (
        <div className="bg-red-50 border border-red-300 rounded-lg p-3 text-red-700">
          <strong>Error:</strong> {error}
        </div>
      ) : (
        <>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm font-medium text-gray-600">HTTP Status:</span>
            <span className={`font-mono font-bold text-lg ${statusColor}`}>
              {status}
            </span>
          </div>
          <div>
            <span className="text-sm font-medium text-gray-600 block mb-1">Response Body:</span>
            <pre className="bg-gray-50 border border-gray-200 rounded-lg p-3 overflow-x-auto text-sm font-mono text-gray-800">
              {typeof body === 'object' ? JSON.stringify(body, null, 2) : body}
            </pre>
          </div>
        </>
      )}
    </div>
  );
}