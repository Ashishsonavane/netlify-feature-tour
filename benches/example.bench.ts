import { bench, describe } from "vitest";

function fibonacci(n: number): number {
  if (n < 2) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseQueryString(qs: string): Record<string, string> {
  const params: Record<string, string> = {};
  const pairs = qs.replace(/^\?/, "").split("&");
  for (const pair of pairs) {
    const [key, value] = pair.split("=");
    if (key) {
      params[decodeURIComponent(key)] = decodeURIComponent(value || "");
    }
  }
  return params;
}

describe("fibonacci", () => {
  bench("fib(10)", () => {
    fibonacci(10);
  });

  bench("fib(15)", () => {
    fibonacci(15);
  });

  bench("fib(20)", () => {
    fibonacci(20);
  });
});

describe("slugify", () => {
  bench("simple string", () => {
    slugify("Hello World");
  });

  bench("complex string", () => {
    slugify("  This is a Complex String! With #Special& Characters...  ");
  });

  bench("already slugified", () => {
    slugify("already-a-slug");
  });
});

describe("parseQueryString", () => {
  bench("simple query", () => {
    parseQueryString("?foo=bar&baz=qux");
  });

  bench("encoded query", () => {
    parseQueryString("?name=John%20Doe&city=New%20York&tag=%23hello");
  });

  bench("empty query", () => {
    parseQueryString("");
  });
});
