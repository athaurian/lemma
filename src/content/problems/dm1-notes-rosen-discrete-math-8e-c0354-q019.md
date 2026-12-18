---
id: dm1-notes-rosen-discrete-math-8e-c0354-q019
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 19
question_label: '19'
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
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q018
---

## Problem

Let $P(n)$ be the statement that
$$1 + \frac14 + \frac19 + \cdots + \frac{1}{n^2} < 2 - \frac1n,$$
where $n$ is an integer greater than 1.

a) What is the statement $P(2)$?

b) Show that $P(2)$ is true, completing the basis step of a proof by mathematical induction that $P(n)$ is true for all integers $n$ greater than 1.

c) What is the inductive hypothesis of a proof by mathematical induction that $P(n)$ is true for all integers $n$ greater than 1?

d) What do you need to prove in the inductive step of a proof by mathematical induction that $P(n)$ is true for all integers $n$ greater than 1?

e) Complete the inductive step of a proof by mathematical induction that $P(n)$ is true for all integers $n$ greater than 1.

f) Explain why these steps show that this inequality is true whenever $n$ is an integer greater than 1.

## Hint

In the inductive step compare $\frac{1}{(k+1)^2}$ with $\frac{1}{k} - \frac{1}{k+1} = \frac{1}{k(k+1)}$.

## Solution

**a)** $P(2)$ is the statement $1 + \dfrac14 < 2 - \dfrac12$.

**b)** $1 + \frac14 = \frac54$ and $2 - \frac12 = \frac32$, so $P(2)$ is true.

**c)** The inductive hypothesis is: assume $P(k)$, that is, $1 + \frac14 + \cdots + \frac{1}{k^2} < 2 - \frac1k$, for an arbitrary integer $k > 1$.

**d)** One must show $P(k+1)$: $1 + \frac14 + \cdots + \frac{1}{(k+1)^2} < 2 - \frac{1}{k+1}$.

**e)** By the inductive hypothesis,
$$1 + \frac14 + \cdots + \frac{1}{(k+1)^2} < 2 - \frac1k + \frac{1}{(k+1)^2}.$$
Since $\frac{1}{(k+1)^2} < \frac{1}{k(k+1)} = \frac1k - \frac{1}{k+1}$, the right side is less than
$$2 - \frac1k + \frac1k - \frac{1}{k+1} = 2 - \frac{1}{k+1}.$$
Hence $P(k+1)$ holds.

**f)** The basis step gives $P(2)$ and the inductive step gives $P(k) \to P(k+1)$ for all integers $k > 1$. By mathematical induction, $P(n)$ is true for all integers $n > 1$.
