---
id: "dm1-notes-mcs-mit-c0145-q04"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 4
question_label: "5.4"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0145-q04.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 164)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Problem 5.4.** Prove by induction on $n$ that

$$1 + r + r^2 + \cdots + r^n = \frac{r^{n+1} - 1}{r - 1} \qquad (5.6)$$

for all $n \in \mathbb{N}$ and numbers $r \ne 1$.

## Hint

In the inductive step add $r^{n+1}$ to both sides and put the right side over the common denominator $r - 1$.

## Solution

Proof by induction on $n$. The induction hypothesis $P(n)$ is equation (5.6), for a fixed $r \ne 1$.

**Base case** ($n = 0$). The left side is $1$ (a sum of one term) and the right side is $\frac{r - 1}{r - 1} = 1$, so $P(0)$ holds.

Inductive step: assume $P(n)$, that is, $1 + r + \cdots + r^n = \frac{r^{n+1} - 1}{r - 1}$ for some $n \ge 0$. Adding $r^{n+1}$ to both sides gives

$$1 + r + \cdots + r^n + r^{n+1} = \frac{r^{n+1} - 1}{r - 1} + r^{n+1} = \frac{r^{n+1} - 1 + r^{n+1}(r - 1)}{r - 1} = \frac{r^{n+2} - 1}{r - 1},$$

which is $P(n+1)$.

By induction $P(n)$ holds for all $n \in \mathbb{N}$. $\square$
