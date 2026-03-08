import { Form, Response } from "./types";

export const store: {
	forms: Map<string, Form>;
	responses: Map<string, Response[]>;
} = {
	forms: new Map(),
	responses: new Map(),
};
