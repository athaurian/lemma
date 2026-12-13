---
id: "dm1-notes-mcs-mit-c0145-q16"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 16
question_label: "5.16"
points: null
language: "en"
topics:
  - "strong-induction"
  - "predicate-logic"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 170)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Assertions (g) and (i) are printed identically in the source."
---

## Problem

**Problem 5.16.** Suppose $P(n)$ is a predicate on nonnegative numbers, and suppose

$$\forall k: P(k) \implies P(k+2). \qquad (5.17)$$

For $P$'s that satisfy (5.17), some of the assertions below Can hold for some, but not all, such $P$, other assertions Always hold no matter what the $P$ may be, and some Never hold for any such $P$. Indicate which case applies for each of the assertions and briefly explain why.

(a) $\forall n \ge 0: P(n)$

(b) $\text{NOT}(P(0)) \text{ AND } \forall n \ge 1: P(n)$

(c) $\forall n \ge 0: \text{NOT}(P(n))$

(d) $(\forall n \le 100: P(n)) \text{ AND } (\forall n > 100: \text{NOT}(P(n)))$

(e) $(\forall n \le 100: \text{NOT}(P(n))) \text{ AND } (\forall n > 100: P(n))$

(f) $P(0) \implies \forall n: P(n+2)$

(g) $[\exists n: P(2n)] \implies \forall n: P(2n+2)$

(h) $P(1) \implies \forall n: P(2n+1)$

(i) $[\exists n: P(2n)] \implies \forall n: P(2n+2)$

(j) $\exists n: \exists m > n: [P(2n) \text{ AND } \text{NOT}(P(2m))]$

(k) $[\exists n: P(n)] \implies \forall n: \exists m > n: P(m)$

(l) $\text{NOT}(P(0)) \implies \forall n: \text{NOT}(P(2n))$

## Hint

Condition (5.17) only propagates truth upward by steps of two, so it constrains each parity class separately. Test each assertion with $P$ constantly true, $P$ constantly false, and mixed examples.

## Solution

(a) **Can.** $P \equiv \mathrm{T}$ satisfies (5.17) and (a), while $P \equiv \mathrm{F}$ satisfies (5.17) but not (a).

(b) **Can.** $P(0) = \mathrm{F}$, $P(n) = \mathrm{T}$ for $n \ge 1$ satisfies (5.17) and (b), while $P \equiv \mathrm{F}$ satisfies (5.17) but not (b).

(c) **Can.** $P \equiv \mathrm{F}$ satisfies (5.17) and (c), while $P \equiv \mathrm{T}$ satisfies (5.17) but not (c).

(d) **Never.** The assertion requires $P(100)$ and $\text{NOT}(P(102))$, but (5.17) with $k = 100$ gives $P(100) \implies P(102)$, a contradiction.

(e) **Can.** $P(n) = \mathrm{F}$ for $n \le 100$ and $P(n) = \mathrm{T}$ for $n > 100$ satisfies (5.17) and (e), while $P \equiv \mathrm{T}$ satisfies (5.17) but not (e).

(f) **Can.** With $P(0) = \mathrm{F}$ the assertion holds vacuously. It fails for $P$ that is true on all even numbers and false on all odd numbers, since then $P(0)$ is true but $P(3)$ is false.

(g) **Can.** It holds for $P \equiv \mathrm{T}$. It fails for $P$ with $P(0) = P(2) = \mathrm{F}$ and $P(n) = \mathrm{T}$ for all even $n \ge 4$: the premise holds at $n = 2$ but $P(2)$ is false.

(h) **Always.** If $P(1)$ holds, repeated application of (5.17) gives $P(3), P(5), \ldots$, that is, $P(2n+1)$ for every $n$.

(i) **Can.** This assertion is printed identically to (g), so the same answer and examples apply.

(j) **Never.** If $P(2n)$ holds, repeated application of (5.17) gives $P(2m)$ for every $m \ge n$, contradicting $\text{NOT}(P(2m))$ with $m > n$.

(k) **Always.** If $P(n_0)$ holds, then $P(n_0 + 2t)$ holds for every $t \ge 0$ by repeated application of (5.17). Given any $n$, choose $t$ with $n_0 + 2t > n$ and set $m = n_0 + 2t$.

(l) **Can.** It holds for $P \equiv \mathrm{F}$. It fails for $P(0) = \mathrm{F}$ and $P(n) = \mathrm{T}$ for all even $n \ge 2$ (odd values false), which satisfies (5.17) but has $P(2)$ true.
