---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q201"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 26
question_label: "6.4 Exercise 26"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q201.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)"
rubric_files: []
has_diagram: false
---

## Problem

Prove the identity $\binom{n}{r}\binom{r}{k} = \binom{n}{k}\binom{n-k}{r-k}$, whenever $n$, $r$, and $k$ are nonnegative integers with $r \le n$ and $k \le r$,

a) using a combinatorial argument.

b) using an argument based on the formula for the number of $r$-combinations of a set with $n$ elements.

## Hint

For (a) count pairs (an $r$-subset, a $k$-subset of it) by choosing in two orders.

## Solution

a) Count pairs $(R, K)$ where $R$ is an $r$-element subset of an $n$-element set and $K$ is a $k$-element subset of $R$. Choose $R$ then $K$: $\binom{n}{r}\binom{r}{k}$. Choose $K$ first then the remaining $r-k$ elements of $R$: $\binom{n}{k}\binom{n-k}{r-k}$.

b) $\binom{n}{r}\binom{r}{k} = \frac{n!}{r!(n-r)!}\cdot\frac{r!}{k!(r-k)!} = \frac{n!}{k!(r-k)!(n-r)!} = \frac{n!}{k!(n-k)!}\cdot\frac{(n-k)!}{(r-k)!((n-k)-(r-k))!} = \binom{n}{k}\binom{n-k}{r-k}$.
