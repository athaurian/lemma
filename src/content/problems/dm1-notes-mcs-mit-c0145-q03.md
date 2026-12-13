---
id: "dm1-notes-mcs-mit-c0145-q03"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 3
question_label: "5.3"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0145-q03.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 163)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Problem 5.3.** Use induction to prove that

$$1^3 + 2^3 + \cdots + n^3 = \left(\frac{n(n+1)}{2}\right)^2 \qquad (5.5)$$

for all $n \ge 1$.

Remember to formally

1. Declare proof by induction.
2. Identify the induction hypothesis $P(n)$.
3. Establish the base case.
4. Prove that $P(n) \implies P(n+1)$.
5. Conclude that $P(n)$ holds for all $n \ge 1$.

as in the five part template.

## Hint

Expand the square of the triangular number in the inductive step and factor $(n+1)^2$ out of the sum.

## Solution

Proof by induction. The induction hypothesis $P(n)$ is equation (5.5).

Base case ($n = 1$): $1^3 = 1$ and $(1 \cdot 2 / 2)^2 = 1$, so $P(1)$ holds.

Inductive step: assume $P(n)$, that is, $1^3 + 2^3 + \cdots + n^3 = \left(\frac{n(n+1)}{2}\right)^2$ for some $n \ge 1$. Then

$$1^3 + \cdots + n^3 + (n+1)^3 = \left(\frac{n(n+1)}{2}\right)^2 + (n+1)^3 = (n+1)^2\left(\frac{n^2}{4} + n + 1\right) = (n+1)^2 \cdot \frac{n^2 + 4n + 4}{4} = \left(\frac{(n+1)(n+2)}{2}\right)^2,$$

which is $P(n+1)$.

Conclusion: by induction $P(n)$ holds for all $n \ge 1$. $\square$
