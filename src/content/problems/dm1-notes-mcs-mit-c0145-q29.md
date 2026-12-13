---
id: "dm1-notes-mcs-mit-c0145-q29"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 29
question_label: "5.29"
points: null
language: "en"
topics:
  - "strong-induction"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 178)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Problem 5.29.** The following Lemma is true, but the proof given for it below is defective. Pinpoint exactly where the proof first makes an unjustified step and explain why it is unjustified.

**Lemma.** For any prime $p$ and positive integers $n, x_1, x_2, \ldots, x_n$, if $p \mid x_1 x_2 \cdots x_n$, then $p \mid x_i$ for some $1 \le i \le n$.

**Bogus proof.** Proof by strong induction on $n$. The induction hypothesis $P(n)$ is that Lemma holds for $n$.

Base case $n = 1$: When $n = 1$, we have $p \mid x_1$, therefore we can let $i = 1$ and conclude $p \mid x_i$.

Induction step: Now assuming the claim holds for all $k \le n$, we must prove it for $n+1$.

So suppose $p \mid x_1 x_2 \cdots x_{n+1}$. Let $y_n = x_n x_{n+1}$, so $x_1 x_2 \cdots x_{n+1} = x_1 x_2 \cdots x_{n-1} y_n$. Since the right-hand side of this equality is a product of $n$ terms, we have by induction that $p$ divides one of them. If $p \mid x_i$ for some $i < n$, then we have the desired $i$. Otherwise $p \mid y_n$. But since $y_n$ is a product of the two terms $x_n, x_{n+1}$, we have by strong induction that $p$ divides one of them. So in this case $p \mid x_i$ for $i = n$ or $i = n+1$. $\square$

## Hint

The second appeal to the induction hypothesis is applied to a product of two terms. Which cases does the strong induction hypothesis actually cover at that point?

## Solution

The unjustified step is

> But since $y_n$ is a product of the two terms $x_n, x_{n+1}$, we have by strong induction that $p$ divides one of them.

The strong induction hypothesis at this point covers only cases $k \le n$. Applying the lemma to the two-term product $y_n$ requires the case $k = 2$. When $n = 1$, that is when proving the lemma for $n+1 = 2$, the case $k = 2$ is exactly the case being proved, so the argument is circular and the case $n = 2$ is never established. For $n \ge 2$ the appeal is legitimate.

The proof can be repaired by proving the $n = 2$ case directly, which is Euclid's lemma, using the Euclidean algorithm: if $p \mid x_1 x_2$ and $p \nmid x_1$, then $\gcd(p, x_1) = 1$, so $p \mid x_2$.
