import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Code2, Play, Database } from 'lucide-react';
import type { TestExecutionRequest, BatchExecutionSummary, TestExecutionResult } from '@/src/core/contracts/types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'batch' | 'code'>('dashboard');

  const defaultRequest: TestExecutionRequest = {
    targetUrl: '/api/health',
    httpMethod: 'GET',
    payloadJson: '{}',
    headers: { 'X-Custom-Header': 'TestValue' }
  };

  const [batchQueue, setBatchQueue] = useState<TestExecutionRequest[]>([
    { targetUrl: '/api/health', httpMethod: 'GET', payloadJson: '{}', headers: {} },
    { targetUrl: '/api/users/metadata', httpMethod: 'POST', payloadJson: '{"userId":"123"}', headers: {} },
    { targetUrl: '/api/orders/pending', httpMethod: 'GET', payloadJson: '{}', headers: {} },
  ]);
  const [batchResult, setBatchResult] = useState<BatchExecutionSummary | null>(null);
  const [isExecutingBatch, setIsExecutingBatch] = useState(false);

  const executeBatch = async () => {
    setIsExecutingBatch(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const successes: TestExecutionResult[] = [];
    const failures: TestExecutionResult[] = [];
    
    batchQueue.forEach((req, idx) => {
        const isSuccess = idx !== 2;
        const result: TestExecutionResult = {
            isSuccess,
            statusCode: isSuccess ? 200 : 500,
            responseBody: isSuccess ? '{"status":"ok"}' : '{"error":"Validation failed"}',
            elapsedMilliseconds: Math.floor(Math.random() * 200) + 50,
            errorMessage: isSuccess ? undefined : 'Validation mismatch'
        };
        if (isSuccess) successes.push(result);
        else failures.push(result);
    });

    setBatchResult({
        isSuccess: failures.length === 0,
        totalElapsedMilliseconds: 350,
        successfulRuns: successes,
        failedRuns: failures
    });
    setIsExecutingBatch(false);
  };

  const environment = import.meta.env.VITE_API_HARNESS_ENV || 'Local (Detached)';
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'https://localhost:5001/api';

  return (
    <div className="flex h-screen bg-[#09090b] text-[#fafafa] font-sans overflow-hidden">
      {/* Sidebar */}
      <div className="w-[260px] bg-[#0f0f11] border-r border-[#27272a] flex flex-col shrink-0">
        <div className="p-6">
          <div className="font-[800] text-[18px] text-white tracking-[-0.02em] flex items-center">
            <div className="w-6 h-6 bg-[#3b82f6] rounded-[6px] mr-[10px] flex items-center justify-center">
              <span className="text-[12px]">H</span>
            </div>
            API Quality Harness
          </div>
        </div>
        <div className="px-3 flex flex-col mt-4">
          <div className="text-[11px] text-[#a1a1aa] mb-2 px-3 tracking-wider font-[600]">RUNNERS</div>
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`px-3 py-2.5 rounded-[6px] text-[13px] text-left transition-colors mb-1 ${activeTab === 'dashboard' ? 'bg-[#27272a] text-white' : 'text-[#a1a1aa] hover:bg-[#27272a]/50'}`}
          >
            Single Execution
          </button>
          <button 
            onClick={() => setActiveTab('batch')}
            className={`px-3 py-2.5 rounded-[6px] text-[13px] text-left transition-colors mb-1 ${activeTab === 'batch' ? 'bg-[#27272a] text-white' : 'text-[#a1a1aa] hover:bg-[#27272a]/50'}`}
          >
            Batch Orchestration
          </button>
          <button 
            onClick={() => setActiveTab('code')}
            className={`px-3 py-2.5 rounded-[6px] text-[13px] text-left transition-colors ${activeTab === 'code' ? 'bg-[#27272a] text-white' : 'text-[#a1a1aa] hover:bg-[#27272a]/50'}`}
          >
            Generated Code
          </button>

          <div className="text-[11px] text-[#a1a1aa] mb-2 px-3 mt-6 tracking-wider font-[600]">MODULES</div>
          <div className="px-3 py-1.5 text-[13px] text-[#fafafa] flex items-center justify-between group cursor-default">
            Foundation & Isolation <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e]"></div>
          </div>
          <div className="px-3 py-1.5 text-[13px] text-[#fafafa] flex items-center justify-between group cursor-default">
            Orchestration Engine <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e]"></div>
          </div>
        </div>
        
        <div className="mt-auto p-6 border-t border-[#27272a]">
          <div className="text-[12px] text-[#a1a1aa]">Build Status</div>
          <div className="text-[14px] mt-1 flex items-center">
            <span className="w-2 h-2 rounded-[50%] bg-[#22c55e] shadow-[0_0_8px_#22c55e66] inline-block mr-2"></span>
            v1.0.4-stable
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-[#09090b] min-w-0">
        <div className="h-[64px] border-b border-[#27272a] flex items-center justify-between px-6 bg-[#0c0c0e] shrink-0">
          <div>
            <span className="text-[#a1a1aa] text-[13px]">Phase 1 /</span> <span className="font-[500] text-[13px]">Foundation & Isolation</span>
          </div>
          <div className="flex gap-[12px]">
             <div className="bg-[#1e1b4b] text-[#818cf8] px-[10px] py-[4px] rounded-full text-[11px] font-[600] uppercase tracking-[0.05em]">.NET STACK</div>
             <div className="bg-[#064e3b] text-[#34d399] px-[10px] py-[4px] rounded-full text-[11px] font-[600] uppercase tracking-[0.05em]">REACT RUNNER</div>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-6">
          {activeTab === 'dashboard' ? (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-[20px] max-w-5xl">
              <Card className="xl:col-span-2">
                <CardHeader>
                  <CardTitle>ENVIRONMENT CONFIGURATION OVERVIEW</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col md:flex-row gap-[40px]">
                  <div className="flex-1">
                    <div className="text-[12px] text-[#a1a1aa] mb-[8px]">TARGET: DEVELOPMENT (LOCAL)</div>
                    <div className="font-mono text-[12px] bg-[#000] p-[12px] rounded-[4px] border border-[#333] text-[#9cdcfe] leading-[1.5]">
{`{
  "ApiTestHarness": {
    "TargetEnvironment": "Development",
    "TimeoutSeconds": 30
  }
}`}
                    </div>
                  </div>
                  <div className="w-[300px] flex flex-col justify-center">
                    <div className="p-3 pl-3 border-l-[2px] border-[#3b82f6] bg-[#1e1b4b44] mb-[12px]">
                        <div className="text-[11px] text-[#818cf8] font-[700]">VITE_API_BASE_URL</div>
                        <div className="text-[13px] font-mono mt-[2px]">{baseUrl}</div>
                    </div>
                    <div className="p-3 pl-3 border-l-[2px] border-[#22c55e] bg-[#064e3b44]">
                        <div className="text-[11px] text-[#34d399] font-[700]">DOTNET_ENVIRONMENT</div>
                        <div className="text-[13px] font-mono mt-[2px]">{environment}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="flex flex-col">
                <CardHeader>
                  <CardTitle>EXECUTION ENGINE</CardTitle>
                  <CardDescription className="mb-2">Run deterministic assertions against target endpoints.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-[16px] flex flex-col select-none">
                  <div className="grid grid-cols-4 gap-4 mt-2">
                     <div className="col-span-1 space-y-[8px]">
                       <label className="text-[11px] text-[#a1a1aa] uppercase font-[600]">Method</label>
                       <select className="w-full bg-[#000] border border-[#333] rounded-[4px] px-3 py-2 text-[#fafafa] font-mono text-[12px] focus:outline-none focus:border-[#3b82f6]">
                         {['GET', 'POST', 'PUT', 'DELETE', 'PATCH'].map(m => (
                           <option key={m} value={m}>{m}</option>
                         ))}
                       </select>
                     </div>
                     <div className="col-span-3 space-y-[8px]">
                       <label className="text-[11px] text-[#a1a1aa] uppercase font-[600]">Target URI</label>
                       <input 
                         type="text" 
                         defaultValue={defaultRequest.targetUrl}
                         className="w-full bg-[#000] border border-[#333] rounded-[4px] px-3 py-2 text-[#fafafa] font-mono text-[12px] focus:outline-none focus:border-[#3b82f6]" 
                       />
                     </div>
                  </div>
                  
                  <div className="space-y-[8px] flex-1 flex flex-col">
                    <label className="text-[11px] text-[#a1a1aa] uppercase font-[600]">Payload JSON</label>
                    <textarea 
                      rows={5}
                      defaultValue={defaultRequest.payloadJson}
                      className="w-full h-full flex-1 bg-[#000] border border-[#333] rounded-[4px] px-3 py-2 text-[#9cdcfe] font-mono text-[12px] focus:outline-none focus:border-[#3b82f6] resize-none leading-[1.5]"
                    />
                  </div>

                  <div className="pt-2 flex justify-end">
                    <Button variant="default">
                      <Play size={14} className="mr-2 fill-current" /> Execute Test
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="flex flex-col">
                <CardHeader>
                  <CardTitle>EXECUTION RESULT</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col">
                  <div className="flex-1 flex flex-col items-center justify-center text-[#a1a1aa] text-[13px] border border-[#333] rounded-[4px] bg-[#000] min-h-[200px]">
                    <Database size={24} className="mb-3 text-[#27272a]" />
                    Waiting for execution...
                  </div>
                </CardContent>
              </Card>

              <div className="xl:col-span-2 p-[16px] rounded-[8px] bg-gradient-to-r from-[#18181b] to-[#09090b] border border-[#27272a] flex items-center justify-between mt-[4px]">
                <div>
                  <div className="text-[11px] text-[#a1a1aa]">CORE EXECUTION SCHEMAS</div>
                  <div className="text-[14px] font-[500] mt-1">Total Assertions Compliant: 100%</div>
                </div>
                <div className="flex gap-[4px]">
                  <div className="w-[4px] h-[16px] bg-[#3b82f6]"></div>
                  <div className="w-[4px] h-[16px] bg-[#3b82f6]"></div>
                  <div className="w-[4px] h-[16px] bg-[#3b82f6] opacity-60"></div>
                  <div className="w-[4px] h-[16px] bg-[#3b82f6] opacity-30"></div>
                </div>
              </div>

            </div>
          ) : activeTab === 'batch' ? (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-[20px] max-w-5xl animate-in fade-in duration-300">
               <Card className="xl:col-span-2 flex flex-col">
                  <CardHeader>
                    <CardTitle>BATCH EXECUTION ENGINE</CardTitle>
                    <CardDescription className="mb-2">Execute multiple endpoints deterministically.</CardDescription>
                  </CardHeader>
                  <CardContent>
                     <div className="flex justify-between items-center mb-4">
                        <div className="text-[12px] text-[#a1a1aa] uppercase font-[600]">Queued Endpoints ({batchQueue.length})</div>
                        <Button variant="default" onClick={executeBatch} disabled={isExecutingBatch}>
                          <Play size={14} className="mr-2 fill-current" /> {isExecutingBatch ? 'Executing...' : 'Run Batch'}
                        </Button>
                     </div>
                     <div className="border border-[#333] rounded-[4px] bg-[#000] overflow-hidden">
                        <table className="w-full text-left text-[12px]">
                           <thead className="bg-[#18181b] border-b border-[#333] text-[#a1a1aa]">
                              <tr>
                                 <th className="px-3 py-2 font-[600]">Method</th>
                                 <th className="px-3 py-2 font-[600]">Target URI</th>
                                 <th className="px-3 py-2 font-[600]">Payload</th>
                              </tr>
                           </thead>
                           <tbody>
                              {batchQueue.map((req, i) => (
                                 <tr key={i} className="border-b border-[#333] last:border-0 text-[#fafafa]">
                                    <td className="px-3 py-2 font-mono text-[#818cf8]">{req.httpMethod}</td>
                                    <td className="px-3 py-2 font-mono text-[#9cdcfe]">{req.targetUrl}</td>
                                    <td className="px-3 py-2 font-mono text-[#ce9178] truncate max-w-[200px]">{req.payloadJson}</td>
                                 </tr>
                              ))}
                           </tbody>
                        </table>
                     </div>
                  </CardContent>
                </Card>

                {batchResult && (
                  <Card className="xl:col-span-2 flex flex-col">
                    <CardHeader>
                      <CardTitle>BATCH EXECUTION RESULTS</CardTitle>
                      <CardDescription className="mb-2">Total Time: {batchResult.totalElapsedMilliseconds}ms | Success: {batchResult.successfulRuns.length} | Failed: {batchResult.failedRuns.length}</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <div className="border border-[#333] rounded-[4px] bg-[#000] overflow-hidden">
                        <table className="w-full text-left text-[12px]">
                           <thead className="bg-[#18181b] border-b border-[#333] text-[#a1a1aa]">
                              <tr>
                                 <th className="px-3 py-2 font-[600]">Status</th>
                                 <th className="px-3 py-2 font-[600]">Code</th>
                                 <th className="px-3 py-2 font-[600]">Latency</th>
                                 <th className="px-3 py-2 font-[600]">Response</th>
                              </tr>
                           </thead>
                           <tbody className="divide-y divide-[#333]">
                              {batchResult.successfulRuns.concat(batchResult.failedRuns).map((res, i) => (
                                 <tr key={i} className="text-[#fafafa]">
                                    <td className="px-3 py-2">
                                      {res.isSuccess ? (
                                        <span className="bg-[#064e3b] text-[#34d399] px-[6px] py-[2px] rounded-[4px] text-[10px] font-[600] uppercase tracking-[0.05em] border border-[#064e3b]">PASS</span>
                                      ) : (
                                        <span className="bg-[#450a0a] text-red-500 px-[6px] py-[2px] rounded-[4px] text-[10px] font-[600] uppercase tracking-[0.05em] border border-red-900 shadow-[0_0_8px_rgba(239,68,68,0.2)]">FAIL</span>
                                      )}
                                    </td>
                                    <td className="px-3 py-2 font-mono">{res.statusCode}</td>
                                    <td className="px-3 py-2 font-mono">{res.elapsedMilliseconds}ms</td>
                                    <td className={`px-3 py-2 font-mono truncate max-w-[400px] ${res.isSuccess ? 'text-[#a1a1aa]' : 'text-red-400'}`}>
                                      {res.errorMessage || res.responseBody}
                                    </td>
                                 </tr>
                              ))}
                           </tbody>
                        </table>
                       </div>
                    </CardContent>
                  </Card>
                )}
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-[20px] max-w-5xl animate-in fade-in duration-300">
              <Card>
                <CardHeader className="border-b border-[#27272a] pb-[16px]">
                  <CardTitle className="text-[14px] normal-case tracking-normal">
                      <Code2 size={16} /> dotnet-harness/Config/HarnessOptions.cs
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <pre className="p-[16px] text-[12px] font-mono text-[#9cdcfe] bg-[#000] overflow-x-auto leading-[1.5] h-[360px] m-[16px] rounded-[4px] border border-[#333]">
{`namespace ApiTestHarness.Core.Config;

public class HarnessOptions
{
    public const string SectionName = "ApiTestHarness";
    public string TargetEnvironment { get; set; } = "Local";
    public Dictionary<string, string> Environments { get; set; } = new();
    public int TimeoutSeconds { get; set; } = 30;

    public string GetBaseUrl()
    {
        if (!Environments.TryGetValue(TargetEnvironment, out var url))
            throw new InvalidOperationException($"Error!");
        return url;
    }
}`}
                  </pre>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="border-b border-[#27272a] pb-[16px]">
                  <CardTitle className="text-[14px] normal-case tracking-normal text-[#ce9178]">
                      <Code2 size={16} /> src/core/http/harnessApiClient.ts
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <pre className="p-[16px] text-[12px] font-mono text-[#ce9178] bg-[#000] overflow-x-auto leading-[1.5] h-[360px] m-[16px] rounded-[4px] border border-[#333]">
{`import axios from 'axios';

const baseUrl = import.meta.env.VITE_API_BASE_URL;

export const harnessApiClient = axios.create({
  baseURL: baseUrl,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'X-Harness-Execution-Context': import.meta.env.VITE_API_HARNESS_ENV
  }
});`}
                  </pre>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
