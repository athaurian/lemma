---
id: dm1-notes-rosen-discrete-math-8e-c0354-q008
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 8
question_label: '8'
points: null
language: en
topics:
- mathematical-induction
- functions-and-sequences
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 350)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0354-q029
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q029
- dm1-notes-rosen-discrete-math-8e-c0354-q007
- dm1-notes-rosen-discrete-math-8e-c0354-q005
---

## Problem

Prove that $2 - 2 \cdot 7 + 2 \cdot 7^2 - \cdots + 2(-7)^n = \dfrac{1 - (-7)^{n+1}}{4}$ whenever $n$ is a nonnegative integer.

## Hint

Basis $n = 0$. In the inductive step the new term is $2(-7)^{k+1}$ and $1 + 7(-7)^{k+1} = 1 - (-7)^{k+2}$.

## Solution

Let $P(n)$ be the identity for a nonnegative integer $n$.

**Basis step ($n = 0$).** The left side is $2$ and the right side is $\dfrac{1 - (-7)}{4} = \dfrac{8}{4} = 2$, so $P(0)$ holds.

**Inductive step.** Assume $P(k)$: $2 - 2 \cdot 7 + \cdots + 2(-7)^k = \dfrac{1 - (-7)^{k+1}}{4}$. Then
$$2 - \cdots + 2(-7)^{k+1} = \frac{1 - (-7)^{k+1}}{4} + 2(-7)^{k+1} = \frac{1 - (-7)^{k+1} + 8(-7)^{k+1}}{4} = \frac{1 + 7(-7)^{k+1}}{4} = \frac{1 - (-7)^{k+2}}{4},$$
which is $P(k+1)$.

**Conclusion.** By mathematical induction, $P(n)$ holds for every nonnegative integer $n$.
