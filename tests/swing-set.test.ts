import { SwingSet } from "../src/swing-set";

describe("SwingSet", () => {
	it("can be instantiated without throwing errors", () => {
		const swingSetInstantiator = () => {
			new SwingSet();
		};
		expect(swingSetInstantiator).not.toThrow(TypeError);
	});
});
