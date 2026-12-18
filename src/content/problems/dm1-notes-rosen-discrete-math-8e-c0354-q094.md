---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q094"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 9
question_label: "9*"
points: null
language: "en"
topics:
  - "strong-induction"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 363)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use strong induction to prove that $\sqrt2$ is irrational. [Hint: Let $P(n)$ be the statement that $\sqrt2 \neq n/b$ for any positive integer $b$.]

## Hint

Basis $n = 1$ (an odd numerator). In the step, if $\sqrt2 = n/b$ then $n^2 = 2b^2$: an odd $n$ is impossible, and an even $n = 2m$ forces $b$ even and contradicts $P(m)$ for $m < n$.

## Solution

Let $P(n)$ be the statement that $\sqrt2 \neq n/b$ for every positive integer $b$. Prove $P(n)$ for all positive integers $n$ by strong induction, which shows that $\sqrt2$ is irrational.

**Basis step ($n = 1$).** If $\sqrt2 = 1/b$ then $1^2 = 2b^2$, which is impossible since $1$ is odd and $2b^2$ is even.

**Inductive step.** Assume $P(j)$ for all $1 \le j \le k$ and suppose for contradiction that $\sqrt2 = (k+1)/b$ for some positive integer $b$. Squaring gives $(k+1)^2 = 2b^2$. If $k+1$ is odd, the left side is odd while $2b^2$ is even, a contradiction. If $k+1 = 2m$ is even, then $4m^2 = 2b^2$, so $b^2 = 2m^2$, which shows $b$ is even, say $b = 2c$. Then $\sqrt2 = 2m/(2c) = m/c$ with $m = (k+1)/2 < k+1$, contradicting $P(m)$ from the inductive hypothesis. Hence $P(k+1)$ holds.

**Conclusion.** By strong induction $P(n)$ holds for all positive integers $n$, so no positive integer $n$ and $b$ satisfy $\sqrt2 = n/b$. Since every positive rational has a representation $n/b$, $\sqrt2$ is irrational.
