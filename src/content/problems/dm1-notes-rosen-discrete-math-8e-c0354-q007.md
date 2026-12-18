---
id: dm1-notes-rosen-discrete-math-8e-c0354-q007
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 7
question_label: '7'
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
- dm1-notes-rosen-discrete-math-8e-c0354-q008
- dm1-notes-rosen-discrete-math-8e-c0354-q005
---

## Problem

Prove that $3 + 3 \cdot 5 + 3 \cdot 5^2 + \cdots + 3 \cdot 5^n = 3(5^{n+1} - 1)/4$ whenever $n$ is a nonnegative integer.

## Hint

Basis $n = 0$. The inductive step is the geometric-series computation $3(5^{k+1}-1)/4 + 3 \cdot 5^{k+1} = 3(5^{k+2}-1)/4$.

## Solution

Let $P(n)$ be the identity for a nonnegative integer $n$.

**Basis step ($n = 0$).** The left side is $3$ and the right side is $3(5 - 1)/4 = 3$, so $P(0)$ holds.

**Inductive step.** Assume $P(k)$: $3 + 3 \cdot 5 + \cdots + 3 \cdot 5^k = 3(5^{k+1} - 1)/4$. Then
$$3 + \cdots + 3 \cdot 5^{k+1} = \frac{3(5^{k+1} - 1)}{4} + 3 \cdot 5^{k+1} = \frac{3(5^{k+1} - 1 + 4 \cdot 5^{k+1})}{4} = \frac{3(5 \cdot 5^{k+1} - 1)}{4} = \frac{3(5^{k+2} - 1)}{4},$$
which is $P(k+1)$.

**Conclusion.** By mathematical induction, $P(n)$ holds for every nonnegative integer $n$.
