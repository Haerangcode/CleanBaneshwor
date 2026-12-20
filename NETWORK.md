
# Network Analysis – CleanBaneshwor

## 1. Project URL

The project is tested locally using Visual Studio Code Live Server.

Example:
http://127.0.0.1:5500/

## 2. HTTP Request and Response

The website uses the Fetch API in JavaScript to request data from data.json.

- HTTP Method: GET
- Requested Resource: data.json
- Expected Status Code: 200 OK
- Purpose: Retrieve household waste management information.

## 3. HTTP Response Headers

The following headers may be inspected using the browser Developer Tools:

| Header | Meaning |
|---|---|
| Content-Type | Identifies the type of returned content, such as JSON. |
| Cache-Control | Provides instructions about caching the response. |
| Last-Modified | Indicates when the resource was last modified, if provided. |

Actual response headers should be recorded from the browser Network panel.

## 4. Browser Caching

When the browser requests the same resource again, it may use its cache.

A response with status 304 Not Modified means the cached resource can be reused because it has not changed.

The actual response depends on the server and cache settings.

### Browser Caching Test

I tested browser caching using Chrome Developer Tools.

- **200 OK:** When I disabled the browser cache and refreshed the website, the browser received a fresh response for `data.json`.
- **304 Not Modified:** When I enabled the cache again and refreshed, the server returned 304 Not Modified. This means the cached version of the file was still valid, so the browser did not need to download the full file again.

Screenshots:
- `network-200.png`
- `network-304.png`
- `network-headers.png`

### DNS Lookup Using nslookup

I used Windows Command Prompt to run:

`nslookup google.com`

The result showed:

- **DNS Server:** vip6-safenet-kmd01.wlink.com.np
- **DNS Server Address:** 2400:1a00:0:32::165
- **Domain Name:** google.com
- **IPv4 Addresses:** 192.178.158.102, 192.178.158.139, 192.178.158.101, 192.178.158.138, 192.178.158.100, 192.178.158.113
- **IPv6 Addresses:** 2404:6800:4002:828::200e

**Explanation:** DNS (Domain Name System) translates human-readable domain names, such as google.com, into IP addresses that computers use to communicate over the internet.

## 5. URL Anatomy

Example URL:

http://127.0.0.1:5500/data.json

- Protocol: http
- Host: 127.0.0.1
- Port: 5500
- Path: /data.json

## 6. DNS Lookup

The command below can be used to inspect DNS information:

```bash
nslookup google.com
```

The command displays DNS information and the IP address returned for the domain.

## 7. Static and Dynamic Content

Static content:
- HTML structure
- CSS styling
- Images

Dynamic content:
- Waste records loaded using JavaScript and JSON.
- Search results.
- Category filtering.
- Sorting.
- Favourite records.
- Information submitted through the form.

## 8. Conclusion

The CleanBaneshwor website uses HTTP requests to retrieve JSON data and JavaScript to display and manage information dynamically.
