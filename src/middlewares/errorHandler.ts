import { type Express, type Request, type Response, type NextFunction } from "express";
import logger from "./../config/logger";
import { DUPLICATE_INVITATION_ERROR, HTTP_STATUS } from "../utils/error";

const errorHandler = (app: Express) => {
	// Express error handling middleware
	app.use((err: any, req: Request, res: Response, __: NextFunction) => {
		let statusCode = 500;
		let errorResponse: any = {
			success: false,
			error: "An unexpected error occurred",
			message: err?.name === "DrizzleQueryError"
				? "Unable to complete your request. Please try again."
				: err?.message || "Something went wrong",
		};

		if (err?.name === "DuplicateInvitationError" || err?.code === DUPLICATE_INVITATION_ERROR) {
			statusCode = HTTP_STATUS.CONFLICT;
			errorResponse = {
				success: false,
				error: DUPLICATE_INVITATION_ERROR,
				message: err.message,
				verdict: err.verdict,
				invitationId: err.invitationId,
				category: err.category,
			};
		} else if (err?.name === "ValidationError" || err?.name === "Validation Error" || err?.message?.includes("ValidationError")) {
			statusCode = HTTP_STATUS.VALIDATION_ERROR;
			const rawMsg = err.message?.replace(/^VALIDATION[ _]ERROR:\s*/i, "") || "Validation failed";
			errorResponse = {
				success: false,
				error: "Validation Error",
				message: rawMsg.charAt(0).toUpperCase() + rawMsg.slice(1),
			};
		} else if (err?.name === "UNAUTHORIZED" || err?.message?.includes("UNAUTHORIZED")) {
			statusCode = HTTP_STATUS.UNAUTHORIZED;
			errorResponse = {
				success: false,
				error: "Not authorized to access",
				message: "Not authorized to access",
			};
		} else if (err?.name === "NOT_FOUND" || err?.message?.includes("NOT_FOUND")) {
			statusCode = HTTP_STATUS.NOT_FOUND;
			errorResponse = {
				success: false,
				error: "Not Found",
				message: err.message,
			};
		} else if (err?.name === "Forbidden" || err?.message?.includes("Forbidden:") || err?.message?.includes("Forbidden")) {
			statusCode = HTTP_STATUS.FORBIDDEN;
			errorResponse = {
				success: false,
				error: "Not authorized to access",
				message: "Not authorized to access",
			};
		}

		const requestId = res.locals.requestId as string | undefined;
		errorResponse.requestId = requestId;
		logger.error({
			err,
			requestId,
			method: req.method,
			path: req.path,
			statusCode,
		}, "API request failed");
		res.status(statusCode).json(errorResponse);
	});
};

export default errorHandler;
