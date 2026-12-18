---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q206"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 31
question_label: "6.4 Exercise 31"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q206.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)"
rubric_files: []
has_diagram: false
---

## Problem

Prove the hockeystick identity
$$\sum_{k=0}^{r}\binom{n+k}{k} = \binom{n+r+1}{r}$$
whenever $n$ and $r$ are positive integers,

a) using a combinatorial argument.

b) using Pascal's identity.

## Hint

a) Count the $(r+1)$-element subsets of $\{0, 1, \ldots, n+r\}$ by their largest element. b) Induct on $r$ and apply Pascal's identity.

## Solution

a) Count the $(n+1)$-element subsets of $\{0, 1, \ldots, n+r\}$ by their largest element. Such a subset has $\binom{n+r+1}{n+1} = \binom{n+r+1}{r}$ elements in total. If the largest element is $j$ (with $n \le j \le n+r$), the other $n$ elements are chosen from $\{0, \ldots, j-1\}$, giving $\binom{j}{n} = \binom{j}{j-n}$. Summing over $j = n+k$ with $k = 0, \ldots, r$ gives
$$\sum_{k=0}^{r}\binom{n+k}{k} = \binom{n+r+1}{r}.$$

b) Induct on $r$. For $r = 0$: $\binom{n}{0} = 1 = \binom{n+1}{0}$. Step:
$$\sum_{k=0}^{r}\binom{n+k}{k} = \binom{n+r}{r-1} + \binom{n+r}{r} = \binom{n+r+1}{r},$$
using the induction hypothesis and Pascal's identity.
