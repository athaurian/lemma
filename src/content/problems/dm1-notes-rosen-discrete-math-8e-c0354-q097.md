---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q097"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 12
question_label: "12"
points: null
language: "en"
topics:
  - "strong-induction"
  - "functions-and-sequences"
difficulty: 2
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

Use strong induction to show that every positive integer can be written as a sum of distinct powers of two, that is, as a sum of a subset of the integers $2^0 = 1$, $2^1 = 2$, $2^2 = 4$, and so on. [Hint: For the inductive step, separately consider the case where $k+1$ is even and where it is odd. When it is even, note that $(k+1)/2$ is an integer.]

## Hint

Basis $n = 1 = 2^0$. For $k+1$ even, double the representation of $(k+1)/2$. For odd, use $k+1 = 2m+1$ and add $2^0$ to the doubled representation of $m$.

## Solution

Let $P(n)$ be the statement that $n$ is a sum of distinct powers of $2$.

**Basis step ($n = 1$).** $1 = 2^0$.

**Inductive step.** Assume $P(j)$ for all $1 \le j \le k$ and consider $n = k+1$.

If $n$ is even, $n = 2m$ with $1 \le m \le k$ (since $n \ge 2$), so by the inductive hypothesis $m = 2^{a_1} + \cdots + 2^{a_r}$ with distinct $a_i$. Then $n = 2^{a_1+1} + \cdots + 2^{a_r+1}$, again a sum of distinct powers of $2$.

If $n$ is odd, $n = 2m + 1$ with $m \le k$, so $m = 2^{a_1} + \cdots + 2^{a_r}$ with distinct $a_i$. Then $n = 2^{a_1+1} + \cdots + 2^{a_r+1} + 2^0$, and all exponents are distinct because $a_i + 1 \ge 1$.

**Conclusion.** By strong induction, $P(n)$ holds for every positive integer $n$.
