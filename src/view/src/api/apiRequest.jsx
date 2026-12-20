
const apiRequest = async (url, method = "GET", headers = {}, body = null, params = {},) => {
    try {
        const requestUrl = new URL(url);

        Object.entries(params).forEach(([key, value]) => {
            if (value !== null && value !== undefined) {
                requestUrl.searchParams.append(key, value);
            }
        });

        const config = { method: method.toUpperCase(), headers: { ...headers, }, };

        // Add body for methods that support it
        if (body !== null && !["GET", "HEAD"].includes(config.method)) {
            if (body instanceof FormData) {
                config.body = body;
            } else {
                config.headers["Content-Type"] =
                    config.headers["Content-Type"] || "application/json";

                config.body = JSON.stringify(body);
            }
        }

        // Send request
        const response = await fetch(requestUrl.toString(), config);

        // Handle response
        const contentType = response.headers.get("content-type");

        let data = null;
        if (contentType?.includes("application/json"))
            data = await response.json();
        else
            data = await response.text();

        // Return structured response
        return { success: response.ok, status: response.status, statusText: response.statusText, data, headers: response.headers, };

    } catch (error) {
        return { success: false, status: null, statusText: "Request Failed", data: null, error: error.message, };
    }
};

export default apiRequest;
