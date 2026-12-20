# Network Analysis – CleanBaneshwor

## 1. Project URL

The project is hosted using GitHub Pages and can be accessed through HTTPS.

**Live Website:**  
https://haerangcode.github.io/CleanBaneshwor/

The website was also tested locally using Visual Studio Code Live Server.

Local URL example:  
http://127.0.0.1:5500/

## 2. HTTP Request and Response

The website uses the JavaScript Fetch API to request data from `data.json`.

- **HTTP Method:** GET
- **Requested Resource:** data.json
- **Purpose:** Retrieve household waste management information.
- **Successful Response:** 200 OK

The browser sends a GET request to retrieve the JSON file, which JavaScript uses to display the waste information.

## 3. HTTP Response Headers

I inspected the response headers using Chrome Developer Tools.

| Header | Meaning |
|---|---|
| Content-Type | Identifies the type of returned content, such as JSON. |
| Cache-Control | Provides instructions about caching the response. |
| Last-Modified | Indicates when the resource was last modified. |

The actual response headers can be viewed in the Network panel under the Headers section.

## 4. Browser Caching

Browser caching helps reduce unnecessary downloads by allowing the browser to reuse previously downloaded resources.

I tested browser caching using Chrome Developer Tools.

- **200 OK:** When browser cache was disabled and the website was refreshed, the browser received a fresh response for `data.json`.
- **304 Not Modified:** When browser cache was enabled again, the server returned 304 Not Modified. This means the cached resource could be reused because it had not changed.

### Screenshots

- `network-200.png` – Fresh response.
- `network-304.png` – Cached response.
- `network-headers.png` – HTTP response headers.

## 5. DNS Lookup Using nslookup

I used Windows PowerShell to perform a DNS lookup for the GitHub Pages domain.

Command used:

```bash
nslookup haerangcode.github.io
```

The DNS lookup helps identify the IP address associated with the GitHub Pages hostname.

**Screenshot:** `nslookup.png`

DNS (Domain Name System) translates human-readable domain names into IP addresses that computers use to communicate over the internet.

## 6. URL Anatomy

Example URL:

https://haerangcode.github.io/CleanBaneshwor/

- **Scheme:** https
- **Host:** haerangcode.github.io
- **Path:** /CleanBaneshwor/

HTTPS provides an encrypted connection between the browser and the website.

## 7. Static and Dynamic Content

### Static Content

- HTML structure.
- CSS styling.
- Images and icons.

### Dynamic Content

- Waste records loaded using JavaScript and JSON.
- Search results.
- Category filtering.
- Sorting.
- Favourite records saved using Local Storage.
- Information submitted through the report form.

## 8. Conclusion

The CleanBaneshwor website uses HTTPS through GitHub Pages to provide access to the website. JavaScript Fetch API retrieves JSON data, while browser caching helps manage repeated requests.

The project demonstrates HTTP requests, response headers, browser caching, DNS lookup, URL structure, and the difference between static and dynamic website content.