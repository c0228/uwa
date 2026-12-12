
<?php
/**
 * eSahayak API - Common PHP Consumer
 * VYT (Verify Your Tenant)
 *
 * Requirements:
 * - PHP 7.4+
 * - PHP cURL extension
 */

class ESahayakAPI
{
    private $baseUrl;
    private $apiKey;
    private $timeout;

    public function __construct($baseUrl, $apiKey = null, $timeout = 30)
    {
        $this->baseUrl = rtrim($baseUrl, '/');
        $this->apiKey = $apiKey;
        $this->timeout = $timeout;
    }

    /**
     * Common API Request Method
     *
     * @param string $url
     * @param string $method
     * @param array|null $request
     * @param array $headers
     * @return array
     */
    public function request(
        $url,
        $method = 'GET',
        $request = null,
        $headers = []
    ) {
        $method = strtoupper($method);

        // Support both relative and absolute URLs
        $apiUrl = preg_match('/^https?:\/\//i', $url)
            ? $url
            : $this->baseUrl . '/' . ltrim($url, '/');

        $defaultHeaders = [
            'Accept: application/json',
            'Content-Type: application/json'
        ];

        // Add authentication header if configured.
        // Change this according to eSahayak's actual API documentation.
        if (!empty($this->apiKey)) {
            $defaultHeaders[] = 'Authorization: Bearer ' . $this->apiKey;
        }

        $headers = array_merge($defaultHeaders, $headers);

        $curl = curl_init();

        curl_setopt_array($curl, [
            CURLOPT_URL => $apiUrl,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_CUSTOMREQUEST => $method,
            CURLOPT_HTTPHEADER => $headers,
            CURLOPT_CONNECTTIMEOUT => 10,
            CURLOPT_TIMEOUT => $this->timeout,
            CURLOPT_SSL_VERIFYPEER => true,
            CURLOPT_SSL_VERIFYHOST => 2
        ]);

        // Attach request body for supported methods
        if ($request !== null && in_array($method, [
            'POST', 'PUT', 'PATCH', 'DELETE'
        ])) {
            curl_setopt(
                $curl,
                CURLOPT_POSTFIELDS,
                json_encode($request, JSON_UNESCAPED_SLASHES)
            );
        }

        $response = curl_exec($curl);

        $httpCode = curl_getinfo($curl, CURLINFO_HTTP_CODE);
        $curlError = curl_error($curl);

        curl_close($curl);

        if ($response === false) {
            return [
                'success' => false,
                'http_code' => $httpCode,
                'error' => $curlError,
                'data' => null
            ];
        }

        $decodedResponse = json_decode($response, true);

        return [
            'success' => $httpCode >= 200 && $httpCode < 300,
            'http_code' => $httpCode,
            'error' => null,
            'data' => $decodedResponse,
            'raw_response' => $response
        ];
    }
}
