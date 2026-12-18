---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q012"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 12
question_label: "12"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 2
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

Prove that
$$\sum_{j=0}^{n} \left(-\frac12\right)^j = \frac{2^{n+1} + (-1)^n}{3 \cdot 2^n}$$
whenever $n$ is a nonnegative integer.

## Hint

Basis $n = 0$. In the inductive step add $(-1/2)^{k+1}$ and use $2(-1)^k - 3(-1)^k = (-1)^{k+1}$.

## Solution

Let $P(n)$ be the identity for a nonnegative integer $n$.

**Basis step ($n = 0$).** The left side is $(-1/2)^0 = 1$ and the right side is $\dfrac{2 + 1}{3 \cdot 1} = 1$, so $P(0)$ holds.

**Inductive step.** Assume $P(k)$: $\displaystyle\sum_{j=0}^{k} (-1/2)^j = \frac{2^{k+1} + (-1)^k}{3 \cdot 2^k}$. Then
$$\sum_{j=0}^{k+1} \left(-\frac12\right)^j = \frac{2^{k+1} + (-1)^k}{3 \cdot 2^k} + \frac{(-1)^{k+1}}{2^{k+1}} = \frac{2\bigl(2^{k+1} + (-1)^k\bigr) + 3(-1)^{k+1}}{3 \cdot 2^{k+1}}.$$
The numerator is $2^{k+2} + 2(-1)^k + 3(-1)^{k+1} = 2^{k+2} + 2(-1)^k - 3(-1)^k = 2^{k+2} + (-1)^{k+1}$, so
$$\sum_{j=0}^{k+1} \left(-\frac12\right)^j = \frac{2^{k+2} + (-1)^{k+1}}{3 \cdot 2^{k+1}},$$
which is $P(k+1)$.

**Conclusion.** By mathematical induction, $P(n)$ holds for every nonnegative integer $n$. (The identity also follows from the finite geometric sum with ratio $-1/2$.)
