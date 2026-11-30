/**
 * Bond Progress API Route
 *
 * POST /api/bonds/progress - Update bond XP and progress
 */

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { supabaseServer } from '@/lib/supabase';
import { updateBondProgress, getXpReward } from '@/lib/database/services/bond-service';
import {
  successResponse,
  errorResponse,
  handleApiError,
  parseRequestBody,
} from '@/lib/api-utils';

/**
 * POST /api/bonds/progress
 *
 * Update bond progress and XP
 *
 * Body parameters:
 * - userId: User ID
 * - luminorId: Luminor ID
 * - xpGained: XP amount (optional, can use interactionType instead)
 * - interactionType: Type of interaction (message, creation, achievement, daily_streak)
 * - metadata: Additional interaction metadata
 */
export async function POST(request: NextRequest) {
  try {
    // Require authentication
    const {
      data: { user },
      error: authError,
    } = await supabaseServer.auth.getUser();
    if (authError || !user) {
      return errorResponse('UNAUTHORIZED', 'Authentication required', 401);
    }

    // Parse request body
    const body = await parseRequestBody(request);
    if (!body) {
      return errorResponse('INVALID_INPUT', 'Invalid request body', 400);
    }

    // Validate input using Zod
    const progressSchema = z.object({
      luminorId: z.string().uuid(),
      interactionType: z.enum(['message', 'creation', 'achievement', 'daily_streak']),
      metadata: z.record(z.any()).optional(),
    });

    const validation = progressSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        'VALIDATION_ERROR',
        'Invalid input',
        400,
        { errors: validation.error.errors }
      );
    }

    const { luminorId, interactionType, metadata } = validation.data;

    // Bind the write to the authenticated user
    const userId = user.id;

    // Determine XP amount server-side
    const xp = getXpReward(interactionType);

    // Update bond progress
    const updatedBond = await updateBondProgress(supabaseServer, {
      userId,
      luminorId,
      xpGained: xp,
      interactionType,
      metadata,
    });

    if (!updatedBond) {
      return errorResponse('NOT_FOUND', 'Bond not found', 404);
    }

    const bondLevel = updatedBond.bondLevel ?? updatedBond.level ?? 1;
    return successResponse({
      bond: updatedBond,
      xpGained: xp,
      message: bondLevel > 1 ? `Bond level ${bondLevel}` : 'Progress updated',
    });
  } catch (error) {
    return handleApiError(error);
  }
}
