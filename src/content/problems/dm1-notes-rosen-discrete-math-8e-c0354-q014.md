---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q014"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 14
question_label: "14"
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

Prove that for every positive integer $n$, $\displaystyle\sum_{k=1}^{n} k 2^k = (n-1)2^{n+1} + 2$.

## Hint

Basis $n = 1$. In the inductive step add $(k+1)2^{k+1}$ and collect $(k-1) + (k+1) = 2k$.

## Solution

Let $P(n)$ be the identity for a positive integer $n$.

**Basis step ($n = 1$).** $\sum_{k=1}^{1} k2^k = 2$ and $(1-1)2^2 + 2 = 2$.

**Inductive step.** Assume $P(k)$: $\sum_{j=1}^{k} j2^j = (k-1)2^{k+1} + 2$. Then
$$\sum_{j=1}^{k+1} j2^j = (k-1)2^{k+1} + 2 + (k+1)2^{k+1} = (2k)2^{k+1} + 2 = k2^{k+2} + 2,$$
which is $P(k+1)$.

**Conclusion.** By mathematical induction, $P(n)$ holds for every positive integer $n$.
