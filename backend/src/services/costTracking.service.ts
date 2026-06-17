export class CostTrackingService {
  public estimateCost(promptTokens: number, completionTokens: number): number {
    const promptCost = promptTokens * 0.00000015;
    const completionCost = completionTokens * 0.0000006;
    return Number((promptCost + completionCost).toFixed(6));
  }
}
