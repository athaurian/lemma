---
id: dm1-notes-rosen-discrete-math-8e-c0354-q013
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 13
question_label: '13'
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
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 351)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0354-q024
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q024
- dm1-notes-rosen-discrete-math-8e-c0354-q017
- dm1-notes-rosen-discrete-math-8e-c0354-q006
---

## Problem

Prove that $1^2 - 2^2 + 3^2 - \cdots + (-1)^{n-1} n^2 = (-1)^{n-1} n(n+1)/2$ whenever $n$ is a positive integer.

## Hint

Basis $n = 1$. In the inductive step the new term is $(-1)^n (k+1)^2$ and the bracket becomes $(k+1)(k+2)/2$.

## Solution

Let $P(n)$ be the identity for a positive integer $n$.

**Basis step ($n = 1$).** Both sides are $1$.

**Inductive step.** Assume $P(k)$: $1^2 - 2^2 + \cdots + (-1)^{k-1} k^2 = (-1)^{k-1} \dfrac{k(k+1)}{2}$. Then
$$1^2 - \cdots + (-1)^k (k+1)^2 = (-1)^{k-1}\frac{k(k+1)}{2} + (-1)^k (k+1)^2 = (-1)^k \left((k+1)^2 - \frac{k(k+1)}{2}\right),$$
using $(-1)^{k-1} = -(-1)^k$. The bracket equals $(k+1)\left(k+1 - \frac{k}{2}\right) = \frac{(k+1)(k+2)}{2}$, so the sum is $(-1)^k \dfrac{(k+1)(k+2)}{2}$, which is $P(k+1)$.

**Conclusion.** By mathematical induction, $P(n)$ holds for every positive integer $n$.
