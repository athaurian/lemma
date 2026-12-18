---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q009"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 9
question_label: "9"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0354-q009.py"
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Find a formula for the sum of the first $n$ even positive integers.

b) Prove the formula that you conjectured in part (a).

## Hint

Compute the sums $2, 2+4, 2+4+6, \ldots$ and guess $n(n+1)$. Prove it by induction.

## Solution

**a)** The sums are $2 = 2$, $2 + 4 = 6$, $2 + 4 + 6 = 12$, $2 + 4 + 6 + 8 = 20$, which are $1 \cdot 2$, $2 \cdot 3$, $3 \cdot 4$, $4 \cdot 5$. The conjecture is
$$2 + 4 + \cdots + 2n = \boxed{n(n+1)}.$$

**b)** Let $P(n)$ be this identity.

*Basis step ($n = 1$).* $2 = 1 \cdot 2$.

*Inductive step.* Assume $2 + 4 + \cdots + 2k = k(k+1)$. Then
$$2 + \cdots + 2k + 2(k+1) = k(k+1) + 2(k+1) = (k+1)(k+2),$$
which is $P(k+1)$.

*Conclusion.* By mathematical induction, $2 + 4 + \cdots + 2n = n(n+1)$ for every positive integer $n$.

A verification script checks the formula numerically for a range of $n$.
