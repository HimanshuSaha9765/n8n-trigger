'use client'; // This tells Next.js it's a client-side component

import { useState } from 'react';
import { workflows } from '@/config/workflows';
import WorkflowCard from '@/components/WorkflowCard';
import WorkflowForm from '@/components/WorkflowForm';
import ResponsePanel from '@/components/ResponsePanel';

export default function Home() {
  // Which workflow is currently expanded? (null = none)
  const [selectedWorkflowId, setSelectedWorkflowId] = useState(null);
  // Form values: key-value pairs from the inputs
  const [formData, setFormData] = useState({});
  // Request state
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState(null); // { status, body, error }

  // Toggle card: if already selected, close; otherwise open and reset form/output
  const handleSelectWorkflow = (id) => {
    if (selectedWorkflowId === id) {
      // Close the currently open one
      setSelectedWorkflowId(null);
      setFormData({});
      setResponse(null);
    } else {
      setSelectedWorkflowId(id);
      // Reset form to empty values or defaults
      const workflow = workflows.find(w => w.id === id);
      const initial = {};
      if (workflow) {
        workflow.inputs.forEach(inp => {
          initial[inp.key] = ''; // default empty
        });
      }
      setFormData(initial);
      setResponse(null);
    }
  };

  // Update form data when user types
  const handleInputChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  // Clear all: deselect, reset form, reset output
  const handleClear = () => {
    setSelectedWorkflowId(null);
    setFormData({});
    setResponse(null);
  };

  // Execute the selected workflow
  const handleRun = async () => {
    const workflow = workflows.find(w => w.id === selectedWorkflowId);
    if (!workflow || !workflow.url) {
      setResponse({ error: 'Webhook URL is not configured. Check your environment variables.' });
      return;
    }

    setIsLoading(true);
    setResponse(null); // clear previous response

    // Prepare fetch options
    const options = {
      method: workflow.method,
      headers: {
        // n8n expects JSON, so we set this header
        'Content-Type': 'application/json',
      },
    };

    // For GET/HEAD requests, do not attach a body; for others, stringify formData
    if (workflow.method !== 'GET' && workflow.method !== 'HEAD') {
      options.body = JSON.stringify(formData);
    }

    // Set a timeout (10 seconds) to avoid hanging
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);
    options.signal = controller.signal;

    try {
      const res = await fetch(workflow.url, options);
      clearTimeout(timeoutId);

      // Try to parse JSON response; fallback to text
      let body;
      const contentType = res.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        body = await res.json();
      } else {
        body = await res.text();
      }

      setResponse({
        status: res.status,
        body,
      });
    } catch (err) {
      clearTimeout(timeoutId);
      if (err.name === 'AbortError') {
        setResponse({ error: 'Request timed out after 10 seconds.' });
      } else {
        setResponse({ error: `Network error: ${err.message}` });
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Find the currently selected workflow object
  const selectedWorkflow = workflows.find(w => w.id === selectedWorkflowId);

  return (
    <div className="min-h-screen px-4 py-8 max-w-3xl mx-auto">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-indigo-600">n8n Workflow Trigger</h1>
        <p className="mt-2 text-lg text-gray-600">
          Choose a workflow, fill in any required fields, and fire the webhook.
        </p>
      </header>

      {/* Workflow Cards */}
      <div className="space-y-4">
        {workflows.map(workflow => (
          <WorkflowCard
            key={workflow.id}
            workflow={workflow}
            isSelected={selectedWorkflowId === workflow.id}
            onSelect={() => handleSelectWorkflow(workflow.id)}
          />
        ))}
      </div>

      {/* Expanded Form and Action Buttons */}
      {selectedWorkflow && (
        <div className="mt-6">
          <WorkflowForm
            workflow={selectedWorkflow}
            formData={formData}
            onChange={handleInputChange}
          />
          <div className="flex gap-3 mt-4">
            <button
              onClick={handleRun}
              disabled={isLoading}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {isLoading ? 'Running...' : 'Run Workflow'}
            </button>
            <button
              onClick={handleClear}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-6 rounded-lg transition"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* Loading indicator while request is in flight */}
      {isLoading && (
        <div className="mt-6 text-center text-indigo-600 font-medium animate-pulse">
          Sending request...
        </div>
      )}

      {/* Response Panel */}
      {response && !isLoading && <ResponsePanel response={response} />}
    </div>
  );
}