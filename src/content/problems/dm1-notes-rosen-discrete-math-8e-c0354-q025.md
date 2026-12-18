---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q025"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 25
question_label: "25*"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 351)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that if $h > -1$, then $1 + nh \le (1+h)^n$ for all nonnegative integers $n$. This is called Bernoulli's inequality.

## Hint

Basis $n = 0$. In the inductive step multiply by $1 + h > 0$ and drop the nonnegative term $kh^2$.

## Solution

Let $P(n)$ be the inequality $1 + nh \le (1+h)^n$ for a nonnegative integer $n$, where $h > -1$ is fixed.

**Basis step ($n = 0$).** $1 + 0 \cdot h = 1 \le 1 = (1+h)^0$.

**Inductive step.** Assume $P(k)$: $1 + kh \le (1+h)^k$. Since $1 + h > 0$, multiplying both sides by $1+h$ preserves the inequality:
$$(1+h)^{k+1} \ge (1 + kh)(1+h) = 1 + (k+1)h + kh^2 \ge 1 + (k+1)h,$$
because $kh^2 \ge 0$. This is $P(k+1)$.

**Conclusion.** By mathematical induction, $1 + nh \le (1+h)^n$ for every nonnegative integer $n$.
