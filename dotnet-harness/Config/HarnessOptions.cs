namespace ApiTestHarness.Core.Config;

public class HarnessOptions
{
    public const string SectionName = "ApiTestHarness";
    public string TargetEnvironment { get; set; } = "Local";
    public Dictionary<string, string> Environments { get; set; } = new();
    public int TimeoutSeconds { get; set; } = 30;

    public string GetBaseUrl()
    {
        if (!Environments.TryGetValue(TargetEnvironment, out var url))
        {
            throw new InvalidOperationException($"Configuration error: Target environment '{TargetEnvironment}' is not defined.");
        }
        return url;
    }
}
