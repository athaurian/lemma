---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q119"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 34
question_label: "34"
points: null
language: "en"
topics:
  - "strong-induction"
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 364)"
rubric_files: []
references:
  - kind: problem
    label: Exercise 33
    id: dm1-notes-rosen-discrete-math-8e-c0354-q118
has_diagram: false
has_illegible: false
---

## Problem

Prove that $\sum_{j=1}^{n} j(j+1)(j+2) \cdots (j+k-1) = n(n+1)(n+2) \cdots (n+k)/(k+1)$ for all positive integers $k$ and $n$. [Hint: Use a technique from Exercise 33.]

## Hint

Double induction as in Exercise 33: for each $k$ prove the identity for all $n$ by induction on $n$. The step adds $(n+1)\cdots(n+k)$ and uses $\frac{n}{k+1} + 1 = \frac{n+k+1}{k+1}$.

## Solution

Let $P(n,k)$ be the identity. Prove $P(n,k)$ for all positive $n,k$ by double induction: fix $k$ and induct on $n$.

**Base case ($n = 1$).** The left side is $1 \cdot 2 \cdots k$ and the right side is $1 \cdot 2 \cdots k \cdot (k+1)/(k+1)$, equal.

**Inductive step.** Assume $P(n,k)$ for a fixed $k$ and some $n$:
$$\sum_{j=1}^{n} j(j+1)\cdots(j+k-1) = \frac{n(n+1)\cdots(n+k)}{k+1}.$$
Adding the next term $(n+1)(n+2)\cdots(n+k)$,
$$\sum_{j=1}^{n+1} j\cdots(j+k-1) = (n+1)\cdots(n+k)\left(\frac{n}{k+1} + 1\right) = (n+1)\cdots(n+k)\cdot\frac{n+k+1}{k+1},$$
which is $\dfrac{(n+1)(n+2)\cdots(n+k+1)}{k+1}$, that is, $P(n+1,k)$.

By induction on $n$ this proves $P(n,k)$ for every $n$ and each fixed $k$, and since $k$ was arbitrary, for all positive integers $k$ and $n$.
