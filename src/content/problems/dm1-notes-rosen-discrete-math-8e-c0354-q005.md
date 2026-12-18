---
id: dm1-notes-rosen-discrete-math-8e-c0354-q005
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 5
question_label: '5'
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
- dm1-notes-rosen-discrete-math-8e-c0354-q007
---

## Problem

Prove that $1^2 + 3^2 + 5^2 + \cdots + (2n+1)^2 = \dfrac{(n+1)(2n+1)(2n+3)}{3}$ whenever $n$ is a nonnegative integer.

## Hint

Induct on $n$ with basis $n = 0$. In the inductive step add the next odd square $(2k+3)^2$ and factor $(2k+3)$.

## Solution

Let $P(n)$ be the identity for a nonnegative integer $n$.

**Basis step ($n = 0$).** The left side is $1^2 = 1$ and the right side is $\dfrac{1 \cdot 1 \cdot 3}{3} = 1$, so $P(0)$ holds.

**Inductive step.** Assume $P(k)$ holds for an arbitrary nonnegative integer $k$, that is,
$$1^2 + 3^2 + \cdots + (2k+1)^2 = \frac{(k+1)(2k+1)(2k+3)}{3}.$$
The next term after $(2k+1)^2$ is $(2k+3)^2$, so by the inductive hypothesis
$$1^2 + \cdots + (2k+1)^2 + (2k+3)^2 = \frac{(k+1)(2k+1)(2k+3)}{3} + (2k+3)^2 = \frac{(2k+3)\bigl((k+1)(2k+1) + 3(2k+3)\bigr)}{3}.$$
The bracket equals $2k^2 + 3k + 1 + 6k + 9 = 2k^2 + 9k + 10 = (k+2)(2k+5)$, hence
$$1^2 + \cdots + (2k+3)^2 = \frac{(k+2)(2k+3)(2k+5)}{3},$$
which is $P(k+1)$.

**Conclusion.** By mathematical induction, $P(n)$ holds for every nonnegative integer $n$.
