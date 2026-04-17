# Explanation.md

### What was the bug?
The `HttpClient.request` method contained two primary issues:
1. **Type Validation Failure**: The logic failed to handle `oauth2Token` when it was a plain object (e.g., from JSON deserialization). The `instanceof` check ignored these objects, causing the client to skip both the expiration check and the attachment of the `Authorization` header.
2. **Object Mutation**: The method directly modified the `headers` object passed in the `opts` argument, causing side effects in the caller's scope.

---

### Why did it happen?
1. **Strict Instance Checking**: The code used `this.oauth2Token instanceof OAuth2Token` as a gatekeeper. Plain objects are truthy but fail `instanceof` checks, leading to a state where the API requested a token but the logic provided none.
2. **Pass-by-Reference**: In JavaScript/TypeScript, objects are passed by reference. Assigning `headers["Authorization"] = ...` permanently altered the original object provided by the user.

---

### Why does your fix actually solve it?
1. **Normalization**: By updating the conditional to `!(this.oauth2Token instanceof OAuth2Token)`, the fix ensures that any state not already a class instance (including null or plain objects) triggers a `refreshOAuth2()`, guaranteeing a valid `asHeader()` method is available.
2. **Immutability**: Using the spread operator (`const headers = { ...opts?.headers }`) creates a shallow copy. This ensures the `Authorization` header is only added to the local request configuration and does not leak back to the caller's data.



---

### What’s one realistic case / edge case your tests still don’t cover?
**Asynchronous Race Conditions**: If multiple `request` calls are made simultaneously while the token is expired, both may trigger `refreshOAuth2` independently because the refresh logic is not atomic or locked. In a high-concurrency environment, this could lead to redundant authentication requests or inconsistent token states.