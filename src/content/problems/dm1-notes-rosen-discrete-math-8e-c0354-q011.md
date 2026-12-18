---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q011"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 11
question_label: "11"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0354-q011.py"
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Find a formula for
$$\frac12 + \frac14 + \frac18 + \cdots + \frac{1}{2^n}$$
by examining the values of this expression for small values of $n$.

b) Prove the formula you conjectured in part (a).

## Hint

The partial sums are $\frac12, \frac34, \frac78, \ldots$. Guess $1 - \frac{1}{2^n}$.

## Solution

**a)** For $n = 1, 2, 3, 4$ the sums are $\frac12, \frac34, \frac78, \frac{15}{16}$. The conjecture is
$$\frac12 + \frac14 + \cdots + \frac{1}{2^n} = \boxed{1 - \frac{1}{2^n}}.$$

**b)** Let $P(n)$ be this identity.

*Basis step ($n = 1$).* $\frac12 = 1 - \frac12$.

*Inductive step.* Assume the identity for $k$. Then
$$\frac12 + \cdots + \frac{1}{2^k} + \frac{1}{2^{k+1}} = 1 - \frac{1}{2^k} + \frac{1}{2^{k+1}} = 1 - \frac{2}{2^{k+1}} + \frac{1}{2^{k+1}} = 1 - \frac{1}{2^{k+1}},$$
which is $P(k+1)$.

*Conclusion.* By mathematical induction, the sum equals $1 - \frac{1}{2^n}$ for every positive integer $n$.
