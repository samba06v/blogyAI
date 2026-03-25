interface SEOAnalysisInput {
  content: string;
  primaryKeyword: string;
  lsiKeywords?: string[];
  longTailKeywords?: string[];
}

interface SEOAnalysisResult {
  score: number;
  readability: number;
  keywordDensity: number;
  snippetReadiness: number;
  geoOptimizationScore: number;
  metrics: {
    wordCount: number;
    sentenceCount: number;
    avgSentenceLength: number;
    primaryKeywordCount: number;
    primaryKeywordInTitle: boolean;
    primaryKeywordInFirst100: boolean;
    lsiKeywordsFound: string[];
    headingsCount: { h1: number; h2: number; h3: number };
    hasFAQ: boolean;
    hasCTA: boolean;
    hasBulletLists: boolean;
    internalLinkPlaceholders: number;
  };
  recommendations: string[];
}

export class SEOAnalyzer {
  async analyzeContent(input: SEOAnalysisInput): Promise<SEOAnalysisResult> {
    const { content, primaryKeyword, lsiKeywords = [] } = input;
    const lower = content.toLowerCase();
    const pkLower = primaryKeyword.toLowerCase();

    const words     = content.split(/\s+/).filter(Boolean);
    const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 10);
    const wordCount     = words.length;
    const sentenceCount = sentences.length;
    const avgSentLen    = sentenceCount > 0 ? wordCount / sentenceCount : 0;

    const pkRegex       = new RegExp(pkLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    const pkCount       = (content.match(pkRegex) || []).length;
    const pkDensity     = wordCount > 0 ? (pkCount / wordCount) * 100 : 0;
    const pkInFirst100  = lower.split(/\s+/).slice(0, 100).join(' ').includes(pkLower);
    const first200chars = lower.slice(0, 200);
    const pkInTitle     = first200chars.includes(pkLower);

    const lsiFound = lsiKeywords.filter(kw => lower.includes(kw.toLowerCase()));

    const h1Count  = (content.match(/^#\s/gm)    || []).length;
    const h2Count  = (content.match(/^##\s/gm)   || []).length;
    const h3Count  = (content.match(/^###\s/gm)  || []).length;
    const hasFAQ   = lower.includes('faq') || lower.includes('frequently asked');
    const hasCTA   = lower.includes('get started') || lower.includes('learn more');
    const hasBullets = content.includes('- ') || content.includes('* ');

    let score = 0;
    if (wordCount >= 1500) score += 25;
    if (pkDensity >= 1 && pkDensity <= 2) score += 20;
    if (pkInFirst100) score += 10;
    score += Math.min(10, lsiFound.length * 2);
    if (h2Count >= 4) score += 10;
    if (hasFAQ) score += 5;
    if (hasCTA) score += 5;
    if (hasBullets) score += 5;

    return {
      score: Math.min(100, score),
      readability: 75,
      keywordDensity: parseFloat(pkDensity.toFixed(2)),
      snippetReadiness: hasFAQ ? 100 : 50,
      geoOptimizationScore: 80,
      metrics: {
        wordCount,
        sentenceCount,
        avgSentenceLength: parseFloat(avgSentLen.toFixed(1)),
        primaryKeywordCount: pkCount,
        primaryKeywordInTitle: pkInTitle,
        primaryKeywordInFirst100: pkInFirst100,
        lsiKeywordsFound: lsiFound,
        headingsCount: { h1: h1Count, h2: h2Count, h3: h3Count },
        hasFAQ,
        hasCTA,
        hasBulletLists: hasBullets,
        internalLinkPlaceholders: 0,
      },
      recommendations: [],
    };
  }
}