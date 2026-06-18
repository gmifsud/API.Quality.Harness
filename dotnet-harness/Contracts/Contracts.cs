namespace ApiTestHarness.Core.Contracts;

public record TestExecutionRequest(
    string TargetUrl,
    string HttpMethod,
    string PayloadJson,
    Dictionary<string, string> Headers
);

public record TestExecutionResult(
    bool IsSuccess,
    int StatusCode,
    string ResponseBody,
    long ElapsedMilliseconds,
    string? ErrorMessage
);

public record BatchExecutionSummary(
    bool IsSuccess,
    long TotalElapsedMilliseconds,
    IReadOnlyList<TestExecutionResult> SuccessfulRuns,
    IReadOnlyList<TestExecutionResult> FailedRuns
);
