namespace ApiTestHarness.Core.Http;

using System.Net.Http.Headers;
using ApiTestHarness.Core.Config;
using Microsoft.Extensions.Options;

public interface IHarnessHttpClient
{
    Task<HttpResponseMessage> SendDeterministicRequestAsync(HttpRequestMessage request, CancellationToken cancellationToken = default);
}

public class HarnessHttpClient : IHarnessHttpClient
{
    private readonly HttpClient _client;
    private readonly HarnessOptions _options;

    public HarnessHttpClient(HttpClient client, IOptions<HarnessOptions> options)
    {
        _client = client ?? throw new ArgumentNullException(nameof(client));
        _options = options?.Value ?? throw new ArgumentNullException(nameof(options));
        
        _client.BaseAddress = new Uri(_options.GetBaseUrl().TrimEnd('/') + "/");
        _client.Timeout = TimeSpan.FromSeconds(_options.TimeoutSeconds);
        
        _client.DefaultRequestHeaders.Accept.Clear();
        _client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));
    }

    public async Task<HttpResponseMessage> SendDeterministicRequestAsync(HttpRequestMessage request, CancellationToken cancellationToken = default)
    {
        // Enforce outbound trace headers or correlation tokens if needed here
        return await _client.SendAsync(request, cancellationToken);
    }
}
