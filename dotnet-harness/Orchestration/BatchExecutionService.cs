namespace ApiTestHarness.Core.Orchestration;

using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Net.Http;
using System.Threading;
using System.Threading.Tasks;
using ApiTestHarness.Core.Contracts;
using ApiTestHarness.Core.Http;

public class BatchExecutionService
{
    private readonly IHarnessHttpClient _httpClient;

    public BatchExecutionService(IHarnessHttpClient httpClient)
    {
        _httpClient = httpClient ?? throw new ArgumentNullException(nameof(httpClient));
    }

    public async Task<BatchExecutionSummary> ExecuteBatchAsync(IEnumerable<TestExecutionRequest> requests, int maxDegreeOfParallelism = 1, CancellationToken cancellationToken = default)
    {
        var stopwatch = Stopwatch.StartNew();
        var successfulRuns = new List<TestExecutionResult>();
        var failedRuns = new List<TestExecutionResult>();
        
        var semaphore = new SemaphoreSlim(maxDegreeOfParallelism, maxDegreeOfParallelism);
        var tasks = new List<Task<TestExecutionResult>>();

        foreach (var request in requests)
        {
            tasks.Add(Task.Run(async () =>
            {
                await semaphore.WaitAsync(cancellationToken);
                try
                {
                    return await ExecuteSingleAsync(request, cancellationToken);
                }
                finally
                {
                    semaphore.Release();
                }
            }, cancellationToken));
        }

        var results = await Task.WhenAll(tasks);
        
        foreach (var result in results)
        {
            if (result.IsSuccess)
                successfulRuns.Add(result);
            else
                failedRuns.Add(result);
        }

        stopwatch.Stop();

        return new BatchExecutionSummary(
            IsSuccess: failedRuns.Count == 0,
            TotalElapsedMilliseconds: stopwatch.ElapsedMilliseconds,
            SuccessfulRuns: successfulRuns,
            FailedRuns: failedRuns
        );
    }

    private async Task<TestExecutionResult> ExecuteSingleAsync(TestExecutionRequest request, CancellationToken cancellationToken)
    {
        var stopwatch = Stopwatch.StartNew();
        try
        {
            var httpRequest = new HttpRequestMessage(new HttpMethod(request.HttpMethod), request.TargetUrl);
            
            if (!string.IsNullOrWhiteSpace(request.PayloadJson) && request.HttpMethod != "GET" && request.HttpMethod != "DELETE")
            {
                httpRequest.Content = new StringContent(request.PayloadJson, System.Text.Encoding.UTF8, "application/json");
            }
            
            foreach (var header in request.Headers)
            {
                httpRequest.Headers.TryAddWithoutValidation(header.Key, header.Value);
            }

            var response = await _httpClient.SendDeterministicRequestAsync(httpRequest, cancellationToken);
            var responseBody = await response.Content.ReadAsStringAsync(cancellationToken);
            stopwatch.Stop();

            return new TestExecutionResult(
                IsSuccess: response.IsSuccessStatusCode,
                StatusCode: (int)response.StatusCode,
                ResponseBody: responseBody,
                ElapsedMilliseconds: stopwatch.ElapsedMilliseconds,
                ErrorMessage: null
            );
        }
        catch (Exception ex)
        {
            stopwatch.Stop();
            return new TestExecutionResult(
                IsSuccess: false,
                StatusCode: 0,
                ResponseBody: string.Empty,
                ElapsedMilliseconds: stopwatch.ElapsedMilliseconds,
                ErrorMessage: ex.Message
            );
        }
    }
}
