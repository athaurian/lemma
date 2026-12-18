---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q015"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 15
question_label: "15"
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

Prove that for every positive integer $n$,
$$1 \cdot 2 + 2 \cdot 3 + \cdots + n(n+1) = \frac{n(n+1)(n+2)}{3}.$$

## Hint

Basis $n = 1$. In the inductive step factor $(k+1)(k+2)$ and use $\frac{k}{3} + 1 = \frac{k+3}{3}$.

## Solution

Let $P(n)$ be the identity for a positive integer $n$.

**Basis step ($n = 1$).** $1 \cdot 2 = 2$ and $\dfrac{1 \cdot 2 \cdot 3}{3} = 2$.

**Inductive step.** Assume $P(k)$: $1 \cdot 2 + \cdots + k(k+1) = \dfrac{k(k+1)(k+2)}{3}$. Then
$$1 \cdot 2 + \cdots + k(k+1) + (k+1)(k+2) = \frac{k(k+1)(k+2)}{3} + (k+1)(k+2) = \frac{(k+1)(k+2)(k+3)}{3},$$
which is $P(k+1)$.

**Conclusion.** By mathematical induction, $P(n)$ holds for every positive integer $n$.
