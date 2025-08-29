import { RequestInfo } from "rwsdk/worker";

export function Home({ ctx }: RequestInfo) {
  return (
    <div>
      <h1>Hello World</h1>
      <p>
        <a href="/form-test" style={{ color: "#007cba", textDecoration: "underline" }}>
          → Go to Form Test Page
        </a>
      </p>
    </div>
  );
}
