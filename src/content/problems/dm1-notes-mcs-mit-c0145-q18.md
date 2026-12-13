---
id: "dm1-notes-mcs-mit-c0145-q18"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 18
question_label: "5.18"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0145-q18.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 171)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Problem 5.18.** You are given $n$ envelopes, numbered $0, 1, \ldots, n-1$. Envelope $0$ contains $2^0 = 1$ dollar, Envelope $1$ contains $2^1 = 2$ dollars, ..., and Envelope $n-1$ contains $2^{n-1}$ dollars. Let $P(n)$ be the assertion that:

> For all nonnegative integers $k < 2^n$, there is a subset of the $n$ envelopes whose contents total to exactly $k$ dollars.

Prove by induction that $P(n)$ holds for all integers $n \ge 1$.

## Hint

For $k \ge 2^n$, use the induction hypothesis on $k - 2^n$ and add Envelope $n$.

## Solution

Proof by induction. The induction hypothesis $P(n)$ is the assertion above.

**Base case** ($n = 1$). The only envelope contains $1$ dollar. For $k < 2^1$ we have $k = 0$ (the empty subset) or $k = 1$ (Envelope $0$), so $P(1)$ holds.

**Inductive step.** Assume $P(n)$ and let $k < 2^{n+1}$.

- If $k < 2^n$, then by $P(n)$ some subset of the first $n$ envelopes totals $k$, and the same subset works among the $n+1$ envelopes.
- If $2^n \le k < 2^{n+1}$, then $k - 2^n < 2^n$, so by $P(n)$ some subset of the first $n$ envelopes totals $k - 2^n$. Adding Envelope $n$, which contains $2^n$ dollars, gives a subset totalling $k$.

So $P(n+1)$ holds. By induction $P(n)$ holds for all $n \ge 1$. $\square$
