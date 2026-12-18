---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q026"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 26
question_label: "26*"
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

Suppose that $a$ and $b$ are real numbers with $0 < b < a$. Prove that if $n$ is a positive integer, then $a^n - b^n \le na^{n-1}(a-b)$.

## Hint

Basis $n = 1$ (equality). In the inductive step write $a^{k+1} - b^{k+1} = a(a^k - b^k) + b^k(a-b)$ and use $b^k < a^k$.

## Solution

Let $P(n)$ be the inequality $a^n - b^n \le na^{n-1}(a-b)$ for a positive integer $n$, where $0 < b < a$ are fixed.

**Basis step ($n = 1$).** $a - b \le 1 \cdot a^0 (a-b) = a - b$, with equality.

**Inductive step.** Assume $P(k)$: $a^k - b^k \le ka^{k-1}(a-b)$. Then
$$a^{k+1} - b^{k+1} = a(a^k - b^k) + b^k(a-b) \le a \cdot ka^{k-1}(a-b) + b^k(a-b) = (ka^k + b^k)(a-b).$$
Because $b < a$ we have $b^k < a^k$, hence $ka^k + b^k < ka^k + a^k = (k+1)a^k$, and since $a - b > 0$,
$$a^{k+1} - b^{k+1} \le (k+1)a^k(a-b),$$
which is $P(k+1)$.

**Conclusion.** By mathematical induction, the inequality holds for every positive integer $n$.
