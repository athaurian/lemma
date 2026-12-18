---
id: dm1-notes-rosen-discrete-math-8e-c0354-q017
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 17
question_label: '17'
points: null
language: en
topics:
- mathematical-induction
- functions-and-sequences
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 351)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0354-q024
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q024
- dm1-notes-rosen-discrete-math-8e-c0354-q013
- dm1-notes-rosen-discrete-math-8e-c0354-q006
---

## Problem

Prove that $\displaystyle\sum_{j=1}^{n} j^4 = \frac{n(n+1)(2n+1)(3n^2 + 3n - 1)}{30}$ whenever $n$ is a positive integer.

## Hint

Basis $n = 1$. In the inductive step add $(k+1)^4$ and factor the result as $(k+1)(k+2)(2k+3)(3(k+1)^2 + 3(k+1) - 1)/30$.

## Solution

Let $P(n)$ be the identity for a positive integer $n$.

**Basis step ($n = 1$).** $\sum_{j=1}^{1} j^4 = 1$ and $\dfrac{1 \cdot 2 \cdot 3 \cdot 5}{30} = 1$.

**Inductive step.** Assume $P(k)$: $\sum_{j=1}^{k} j^4 = \dfrac{k(k+1)(2k+1)(3k^2+3k-1)}{30}$. Then
$$\sum_{j=1}^{k+1} j^4 = \frac{k(k+1)(2k+1)(3k^2+3k-1)}{30} + (k+1)^4 = \frac{(k+1)\bigl(k(2k+1)(3k^2+3k-1) + 30(k+1)^3\bigr)}{30}.$$
The inner factor expands as $6k^4 + 9k^3 + k^2 - k + 30k^3 + 90k^2 + 90k + 30 = 6k^4 + 39k^3 + 91k^2 + 89k + 30$, which factors as $(k+2)(2k+3)(3k^2 + 9k + 5)$. Since $3(k+1)^2 + 3(k+1) - 1 = 3k^2 + 9k + 5$,
$$\sum_{j=1}^{k+1} j^4 = \frac{(k+1)(k+2)(2k+3)\bigl(3(k+1)^2 + 3(k+1) - 1\bigr)}{30},$$
which is $P(k+1)$.

**Conclusion.** By mathematical induction, $P(n)$ holds for every positive integer $n$.
