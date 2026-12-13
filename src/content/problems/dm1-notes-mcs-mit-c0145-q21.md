---
id: "dm1-notes-mcs-mit-c0145-q21"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 21
question_label: "5.21"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "strong-induction"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 174)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Problem 5.21.** Some fundamental principles for reasoning about nonnegative integers are:

1. The Induction Principle,
2. The Strong Induction Principle,
3. The Well Ordering Principle.

Identify which, if any, of the above principles is captured by each of the following inference rules.

(a)

$$\frac{P(0), \quad \forall m: (\forall k \le m: P(k)) \implies P(m+1)}{\forall n: P(n)}$$

(b)

$$\frac{P(b), \quad \forall k \ge b: P(k) \implies P(k+1)}{\forall k \ge b: P(k)}$$

(c)

$$\frac{\exists n: P(n)}{\exists m: [P(m) \text{ AND } (\forall k: P(k) \implies k \ge m)]}$$

(d)

$$\frac{P(0), \quad \forall k > 0: P(k) \implies P(k+1)}{\forall n: P(n)}$$

(e)

$$\frac{\forall m: (\forall k < m: P(k)) \implies P(m)}{\forall n: P(n)}$$

## Hint

Match the shape of the hypothesis with the principle: stepping from one case, stepping from all smaller cases, or extracting a least witness.

## Solution

(a) **Strong Induction Principle.** The inductive step assumes $P(k)$ for every $k \le m$, which is exactly the strong induction hypothesis.

(b) **Induction Principle** (ordinary induction, with base $b$ instead of $0$). The step goes from one case $k$ to $k+1$.

(c) **Well Ordering Principle.** The conclusion states that the set of $n$ with $P(n)$ has a least element $m$.

(d) **None.** The rule is unsound: the step is only given for $k > 0$, so nothing links $P(0)$ to $P(1)$. For example, $P(0) = \mathrm{T}$, $P(1) = \mathrm{F}$ and $P(n) = \mathrm{T}$ for $n \ge 2$ satisfies both hypotheses but not the conclusion.

(e) **Strong Induction Principle** (in the form of the least-counterexample argument). To prove $P(m)$ the hypothesis allows assuming every smaller case.
