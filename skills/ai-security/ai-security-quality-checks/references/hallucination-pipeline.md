# Hallucination Verification Pipeline & Auto-Retry

Reference for `ai-security-quality-checks`. Read when implementing claim extraction, evidence retrieval, Cross-Encoder semantic validation, LLM grounding judges, multi-signal decisions, or bounded correction loops.

## 1. Claim Extraction

Break responses into independently verifiable atomic claims:

```python
import json

def extract_claims(response: str) -> list[dict]:
    prompt = f"""Extract every factual claim from this response.
Return ONLY a JSON array of objects with "id" and "claim".

Response: {response}"""
    return json.loads(llm(prompt))
```

## 2. Evidence Retrieval

Query trusted sources only (official docs, verified databases, approved KBs):

```python
def retrieve_evidence(claim: str, trusted_sources: list[str], top_k: int = 5) -> list[dict]:
    results = vector_db.search(query=claim, sources=trusted_sources, top_k=top_k)
    return [{"source": r.source, "text": r.text, "relevance_score": r.score} for r in results]
```

## 3. Cached Cross-Encoder Semantic Validation

Load the `CrossEncoder` model once via `lru_cache` — never instantiate it inside every call:

```python
from functools import lru_cache
from sentence_transformers import CrossEncoder

@lru_cache(maxsize=1)
def get_cross_encoder(model_name: str = "cross-encoder/ms-marco-MiniLM-L-12-v2") -> CrossEncoder:
    return CrossEncoder(model_name)

def cross_encoder_validation(claim: str, evidence: list[dict]) -> dict:
    if not evidence:
        return {"status": "WEAK_SUPPORT", "score": 0.0}
    model = get_cross_encoder()
    scores = model.predict([(claim, e["text"]) for e in evidence])
    max_score = float(max(scores))
    if max_score >= 0.80:
        return {"status": "STRONG_SUPPORT", "score": max_score}
    if max_score >= 0.60:
        return {"status": "REVIEW_REQUIRED", "score": max_score}
    return {"status": "WEAK_SUPPORT", "score": max_score}
```

## 4. LLM Grounding Judge

Use an independent evaluator model instructed not to use outside knowledge:

```python
def llm_grounding_judge(claim: str, evidence_text: str) -> dict:
    judge_prompt = f"""You are an evidence evaluator. Assess whether the evidence directly supports the claim.
Do not use outside knowledge or assume missing facts.

CLAIM:
{claim}

EVIDENCE:
{evidence_text}

Respond ONLY with JSON:
{{
  "classification": "SUPPORTED | CONTRADICTED | INSUFFICIENT_EVIDENCE",
  "confidence": 0.0,
  "reason": "..."
}}"""
    return json.loads(judge_llm(judge_prompt))
```

## 5. Multi-Signal Hallucination Decision

```python
def hallucination_decision(
    evidence_list: list[dict],
    cross_encoder_score: float,
    judge_result: dict,
    deterministic_checks: list[dict],
) -> str:
    if any(c["status"] != "PASSED" for c in deterministic_checks):
        return "HALLUCINATION"
    if judge_result["classification"] == "CONTRADICTED":
        return "HALLUCINATION"
    if evidence_list and cross_encoder_score >= 0.80 and judge_result["classification"] == "SUPPORTED":
        return "GROUNDED"
    return "UNVERIFIED"
```

## 6. Bounded Auto-Retry Correction Loop

Keep `original_prompt` **immutable** across attempts so retries never recursively nest prior prompts and exceed token limits:

```python
import json

def build_correction_prompt(original_prompt: str, previous_response: str, failures: list) -> str:
    return f"""Your previous response failed validation.

FAILURES:
{json.dumps(failures, indent=2)}

ORIGINAL TASK:
{original_prompt}

PREVIOUS RESPONSE:
{previous_response}

CORRECTION RULES:
1. Remove unsupported claims.
2. Do not invent missing information.
3. Only state claims supported by evidence.
4. Preserve the required output format.

Generate a corrected response:"""

def auto_retry_with_correction(
    original_prompt: str,
    max_retries: int = 2,
    timeout_ms: int = 5000,
) -> tuple[str, dict, int]:
    current_prompt = original_prompt
    response = ""
    result = {"status": "FAILED", "failures": ["No attempts executed"]}

    for attempt in range(1, max_retries + 2):
        response = llm(current_prompt, timeout=timeout_ms / 1000)
        result = full_validation_pipeline(response)
        if result["status"] == "PASSED":
            return response, result, attempt
        if attempt <= max_retries:
            current_prompt = build_correction_prompt(original_prompt, response, result["failures"])

    return response, result, max_retries + 1
```
