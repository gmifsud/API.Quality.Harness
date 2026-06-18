namespace ApiTestHarness.Core.Dictionary;

using ApiTestHarness.Core.Contracts;

public interface IApiDictionary
{
    IEnumerable<TestExecutionRequest> GetDefinedEndpoints();
    TestExecutionRequest GetEndpointDefinition(string endpointKey);
}
