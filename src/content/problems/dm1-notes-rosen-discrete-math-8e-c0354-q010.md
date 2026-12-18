---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q010"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 10
question_label: "10"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0354-q010.py"
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Find a formula for
$$\frac{1}{1 \cdot 2} + \frac{1}{2 \cdot 3} + \cdots + \frac{1}{n(n+1)}$$
by examining the values of this expression for small values of $n$.

b) Prove the formula you conjectured in part (a).

## Hint

The partial sums are $\frac12, \frac23, \frac34, \ldots$. Guess $\frac{n}{n+1}$ and use the telescoping identity $\frac{1}{j(j+1)} = \frac1j - \frac{1}{j+1}$.

## Solution

**a)** For $n = 1, 2, 3, 4$ the sums are $\frac12, \frac23, \frac34, \frac45$. The conjecture is
$$\frac{1}{1 \cdot 2} + \frac{1}{2 \cdot 3} + \cdots + \frac{1}{n(n+1)} = \boxed{\frac{n}{n+1}}.$$

**b)** Let $P(n)$ be this identity.

*Basis step ($n = 1$).* $\frac{1}{1 \cdot 2} = \frac12$.

*Inductive step.* Assume the identity for $k$. Then
$$\frac{1}{1 \cdot 2} + \cdots + \frac{1}{k(k+1)} + \frac{1}{(k+1)(k+2)} = \frac{k}{k+1} + \frac{1}{(k+1)(k+2)} = \frac{k(k+2) + 1}{(k+1)(k+2)} = \frac{(k+1)^2}{(k+1)(k+2)} = \frac{k+1}{k+2},$$
which is $P(k+1)$.

*Conclusion.* By mathematical induction, the sum equals $\frac{n}{n+1}$ for every positive integer $n$. (Equivalently, the sum telescopes: $\frac{1}{j(j+1)} = \frac1j - \frac{1}{j+1}$.)
