---
id: dm1-notes-rosen-discrete-math-8e-c0354-q003
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 3
question_label: '3'
points: null
language: en
topics:
- mathematical-induction
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 350)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0354-q004
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q004
---

## Problem

Let $P(n)$ be the statement that $1^2 + 2^2 + \cdots + n^2 = \dfrac{n(n+1)(2n+1)}{6}$ for the positive integer $n$.

a) What is the statement $P(1)$?

b) Show that $P(1)$ is true, completing the basis step of a proof that $P(n)$ is true for all positive integers $n$.

c) What is the inductive hypothesis of a proof that $P(n)$ is true for all positive integers $n$?

d) What do you need to prove in the inductive step of a proof that $P(n)$ is true for all positive integers $n$?

e) Complete the inductive step of a proof that $P(n)$ is true for all positive integers $n$, identifying where you use the inductive hypothesis.

f) Explain why these steps show that this formula is true whenever $n$ is a positive integer.

## Hint

Work through the template of an induction proof. In part (e) the algebra is $k(k+1)(2k+1)/6 + (k+1)^2 = (k+1)(k+2)(2k+3)/6$.

## Solution

**a)** $P(1)$ is the statement $1^2 = \dfrac{1 \cdot 2 \cdot 3}{6}$.

**b)** Both sides of $P(1)$ equal $1$, since $1^2 = 1$ and $1 \cdot 2 \cdot 3/6 = 1$. So $P(1)$ is true and the basis step is complete.

**c)** The inductive hypothesis is: assume $P(k)$ is true for an arbitrary positive integer $k$, that is,
$$1^2 + 2^2 + \cdots + k^2 = \frac{k(k+1)(2k+1)}{6}.$$

**d)** One must show that $P(k+1)$ is true under this assumption, that is,
$$1^2 + 2^2 + \cdots + k^2 + (k+1)^2 = \frac{(k+1)(k+2)(2k+3)}{6}.$$

**e)** Starting from the left side of $P(k+1)$ and using the inductive hypothesis (marked IH),
$$1^2 + \cdots + k^2 + (k+1)^2 \stackrel{\mathrm{IH}}{=} \frac{k(k+1)(2k+1)}{6} + (k+1)^2 = \frac{(k+1)\bigl(k(2k+1) + 6(k+1)\bigr)}{6}.$$
The bracket simplifies to $2k^2 + 7k + 6 = (k+2)(2k+3)$, so
$$1^2 + \cdots + (k+1)^2 = \frac{(k+1)(k+2)(2k+3)}{6},$$
which is $P(k+1)$. This completes the inductive step.

**f)** The basis step establishes $P(1)$ and the inductive step establishes $P(k) \to P(k+1)$ for every positive integer $k$. By the principle of mathematical induction, $P(n)$ is true for every positive integer $n$.
