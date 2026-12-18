---
id: dm1-notes-rosen-discrete-math-8e-c0354-q018
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 18
question_label: '18'
points: null
language: en
topics:
- mathematical-induction
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 351)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0354-q019
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q019
---

## Problem

Let $P(n)$ be the statement that $n! < n^n$, where $n$ is an integer greater than 1.

a) What is the statement $P(2)$?

b) Show that $P(2)$ is true, completing the basis step of a proof by mathematical induction that $P(n)$ is true for all integers $n$ greater than 1.

c) What is the inductive hypothesis of a proof by mathematical induction that $P(n)$ is true for all integers $n$ greater than 1?

d) What do you need to prove in the inductive step of a proof by mathematical induction that $P(n)$ is true for all integers $n$ greater than 1?

e) Complete the inductive step of a proof by mathematical induction that $P(n)$ is true for all integers $n$ greater than 1.

f) Explain why these steps show that this inequality is true whenever $n$ is an integer greater than 1.

## Hint

The inequality is $n! < n^n$. In the inductive step write $(k+1)! = (k+1)k!$ and use $k^k < (k+1)^k$.

## Solution

**a)** $P(2)$ is the statement $2! < 2^2$.

**b)** $2! = 2$ and $2^2 = 4$, so $2 < 4$ and $P(2)$ is true.

**c)** The inductive hypothesis is: assume $P(k)$ is true for an arbitrary integer $k > 1$, that is, $k! < k^k$.

**d)** One must show $P(k+1)$: $(k+1)! < (k+1)^{k+1}$.

**e)** By the inductive hypothesis (IH),
$$(k+1)! = (k+1) \cdot k! \stackrel{\mathrm{IH}}{<} (k+1) \cdot k^k < (k+1)(k+1)^k = (k+1)^{k+1},$$
where the strict inequality $k^k < (k+1)^k$ holds because $k < k+1$ and both are positive. This proves $P(k+1)$.

**f)** The basis step gives $P(2)$ and the inductive step gives $P(k) \to P(k+1)$ for every integer $k > 1$. By mathematical induction, $P(n)$ is true for all integers $n > 1$.
