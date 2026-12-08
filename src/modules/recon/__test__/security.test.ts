import { describe, expect, it } from "vitest";
import {
  validateTargetUrl,
  isPrivateIp,
  isSameScope,
  isValidHttpUrl,
} from "@/config/security";

describe("isPrivateIp", () => {
  it("detects localhost", () => {
    expect(isPrivateIp("localhost")).toBe(true);
  });

  it("detects IPv6 localhost", () => {
    expect(isPrivateIp("::1")).toBe(true);
  });

  it("detects 10.x.x.x private range", () => {
    expect(isPrivateIp("10.0.0.1")).toBe(true);
    expect(isPrivateIp("10.255.255.255")).toBe(true);
  });

  it("detects 172.16-31.x.x private range", () => {
    expect(isPrivateIp("172.16.0.1")).toBe(true);
    expect(isPrivateIp("172.31.255.255")).toBe(true);
    expect(isPrivateIp("172.15.0.1")).toBe(false);
    expect(isPrivateIp("172.32.0.1")).toBe(false);
  });

  it("detects 192.168.x.x private range", () => {
    expect(isPrivateIp("192.168.0.1")).toBe(true);
    expect(isPrivateIp("192.168.255.255")).toBe(true);
  });

  it("allows public IPs", () => {
    expect(isPrivateIp("8.8.8.8")).toBe(false);
    expect(isPrivateIp("1.1.1.1")).toBe(false);
  });

  it("allows hostnames that are not IPs", () => {
    expect(isPrivateIp("example.com")).toBe(false);
  });
});

describe("validateTargetUrl", () => {
  it("accepts valid https URL", () => {
    const result = validateTargetUrl("https://example.com");
    expect(result.valid).toBe(true);
    expect(result.url?.href).toBe("https://example.com/");
  });

  it("accepts valid http URL", () => {
    const result = validateTargetUrl("http://example.com");
    expect(result.valid).toBe(true);
  });

  it("rejects empty URL", () => {
    const result = validateTargetUrl("");
    expect(result.valid).toBe(false);
    expect(result.error).toBe("URL is required");
  });

  it("rejects invalid URL format", () => {
    const result = validateTargetUrl("not-a-url");
    expect(result.valid).toBe(false);
    expect(result.error).toBe("Invalid URL format");
  });

  it("rejects ftp protocol", () => {
    const result = validateTargetUrl("ftp://example.com/file");
    expect(result.valid).toBe(false);
    expect(result.error).toBe("Only http and https URLs are allowed");
  });

  it("rejects localhost", () => {
    const result = validateTargetUrl("http://localhost:3000");
    expect(result.valid).toBe(false);
    expect(result.error).toBe("Access to private or internal network addresses is not allowed");
  });

  it("rejects 127.0.0.1", () => {
    const result = validateTargetUrl("http://127.0.0.1");
    expect(result.valid).toBe(false);
  });

  it("rejects private IP ranges", () => {
    expect(validateTargetUrl("http://10.0.0.1").valid).toBe(false);
    expect(validateTargetUrl("http://172.16.0.1").valid).toBe(false);
    expect(validateTargetUrl("http://192.168.1.1").valid).toBe(false);
    expect(validateTargetUrl("http://169.254.169.254").valid).toBe(false);
    expect(validateTargetUrl("http://100.64.0.1").valid).toBe(false);
  });

  it("rejects embedded credentials", () => {
    expect(validateTargetUrl("http://user:pass@example.com").valid).toBe(false);
  });

  it("rejects missing hostname", () => {
    const result = validateTargetUrl("https://");
    expect(result.valid).toBe(false);
  });
});

describe("isSameScope", () => {
  it("returns true for same host and protocol", () => {
    expect(isSameScope("https://example.com/page", "https://example.com/script.js")).toBe(true);
  });

  it("returns false for different host", () => {
    expect(isSameScope("https://example.com/page", "https://other.com/script.js")).toBe(false);
  });

  it("returns false for different protocol", () => {
    expect(isSameScope("https://example.com/page", "http://example.com/script.js")).toBe(false);
  });

  it("returns false for invalid URLs", () => {
    expect(isSameScope("not-a-url", "https://example.com/script.js")).toBe(false);
  });
});

describe("isValidHttpUrl", () => {
  it("accepts http and https", () => {
    expect(isValidHttpUrl("http://example.com")).toBe(true);
    expect(isValidHttpUrl("https://example.com")).toBe(true);
  });

  it("rejects other protocols", () => {
    expect(isValidHttpUrl("ftp://example.com")).toBe(false);
    expect(isValidHttpUrl("javascript:alert(1)")).toBe(false);
  });

  it("rejects invalid input", () => {
    expect(isValidHttpUrl("")).toBe(false);
    expect(isValidHttpUrl("not-a-url")).toBe(false);
  });
});
