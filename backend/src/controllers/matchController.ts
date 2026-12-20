import type { Request, Response } from "express";
import { calculateMatch, type QuizScores } from "../services/matchService";
import {
  DEFAULT_ACADEMIC_YEAR,
  DEFAULT_UNIVERSITY,
  getAllFormattedMajors,
} from "../repositories/majorRepository";

export async function getMajors(_req: Request, res: Response): Promise<void> {
  try {
    const majors = await getAllFormattedMajors();
    res.status(200).json({
      success: true,
      data: {
        university: majors[0]?.latestCutoff.university ?? DEFAULT_UNIVERSITY,
        latestAcademicYear: majors[0]?.latestCutoff.academicYear ?? DEFAULT_ACADEMIC_YEAR,
        majors,
      },
    });
  } catch (error) {
    console.error("Error in getMajors controller:", error);
    res.status(500).json({
      success: false,
      error: "Internal Server Error",
    });
  }
}

export async function getRecommendations(req: Request, res: Response): Promise<void> {
  try {
    const { totalScore, quizScores } = (req.body ?? {}) as {
      totalScore?: unknown;
      quizScores?: unknown;
    };

    if (totalScore === undefined || quizScores === undefined) {
      res.status(400).json({
        success: false,
        error: "Missing required fields: totalScore and quizScores",
      });
      return;
    }

    if (typeof totalScore !== "number" || !Number.isFinite(totalScore) || totalScore < 0 || totalScore > 400) {
      res.status(400).json({
        success: false,
        error: "totalScore must be a finite number between 0 and 400",
      });
      return;
    }

    if (
      typeof quizScores !== "object" ||
      quizScores === null ||
      Array.isArray(quizScores) ||
      Object.keys(quizScores).length === 0 ||
      !Object.values(quizScores).every((v) => typeof v === "number" && Number.isFinite(v) && v >= 0)
    ) {
      res.status(400).json({
        success: false,
        error: "quizScores must be a non-empty object with non-negative numeric values",
      });
      return;
    }

    const matchResults = await calculateMatch(totalScore, quizScores as QuizScores);

    res.status(200).json({
      success: true,
      data: matchResults,
    });
  } catch (error) {
    console.error("Error in getRecommendations controller:", error);
    res.status(500).json({
      success: false,
      error: "Internal Server Error",
    });
  }
}
