namespace ApiTestHarness.Core.Dictionary;

using ApiTestHarness.Core.Contracts;

public class ApiDictionary : IApiDictionary
{
    private readonly Dictionary<string, TestExecutionRequest> _endpoints = new();

    public ApiDictionary()
    {
        _endpoints.Add("HealthCheck", new TestExecutionRequest(
            TargetUrl: "health",
            HttpMethod: "GET",
            PayloadJson: "{}",
            Headers: new Dictionary<string, string>()
        ));

        _endpoints.Add("GetUserMetadata", new TestExecutionRequest(
            TargetUrl: "users/metadata",
            HttpMethod: "POST",
            PayloadJson: "{\"userId\": \"usr_12345\"}",
            Headers: new Dictionary<string, string> { { "X-Api-Version", "v2" } }
        ));

        _endpoints.Add("GetPendingOrders", new TestExecutionRequest(
            TargetUrl: "orders/pending",
            HttpMethod: "GET",
            PayloadJson: "{}",
            Headers: new Dictionary<string, string>()
        ));
    }

    public IEnumerable<TestExecutionRequest> GetDefinedEndpoints() => _endpoints.Values;

    public TestExecutionRequest GetEndpointDefinition(string endpointKey)
    {
        if (!_endpoints.TryGetValue(endpointKey, out var request))
        {
            throw new KeyNotFoundException($"Endpoint definition '{endpointKey}' not found in dictionary.");
        }
        return request;
    }
}
