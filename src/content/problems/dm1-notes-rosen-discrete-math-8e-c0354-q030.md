---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q030"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 30
question_label: "30*"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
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

Prove that
$$H_1 + H_2 + \cdots + H_n = (n+1)H_n - n.$$

## Hint

Basis $n = 1$. In the inductive step use $H_{k+1} = H_k + \frac{1}{k+1}$.

## Solution

Let $P(n)$ be the identity for a positive integer $n$, where $H_m$ is the $m$th harmonic number.

**Basis step ($n = 1$).** $H_1 = 1 = 2H_1 - 1$.

**Inductive step.** Assume $P(k)$: $H_1 + \cdots + H_k = (k+1)H_k - k$. Using $H_{k+1} = H_k + \frac{1}{k+1}$,
$$H_1 + \cdots + H_{k+1} = (k+1)H_k - k + H_{k+1} = (k+1)\left(H_{k+1} - \frac{1}{k+1}\right) - k + H_{k+1} = (k+2)H_{k+1} - 1 - k = (k+2)H_{k+1} - (k+1),$$
which is $P(k+1)$.

**Conclusion.** By mathematical induction, $H_1 + \cdots + H_n = (n+1)H_n - n$ for every positive integer $n$.
