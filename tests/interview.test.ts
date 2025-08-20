import { Interview } from "../src/interview";

describe("Interview", () => {
	it("can run test runner", () => {
		const interviewBoilerplate = Interview()
		expect(interviewBoilerplate).toEqual("Interview Boilerplate")
	});
});
