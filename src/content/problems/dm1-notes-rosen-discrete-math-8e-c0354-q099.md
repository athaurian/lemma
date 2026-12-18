---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q099"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 14
question_label: "14"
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
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 363)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose you begin with a pile of $n$ stones and split this pile into $n$ piles of one stone each by successively splitting a pile of stones into two smaller piles. Each time you split a pile you multiply the number of stones in each of the two smaller piles you form, so that if these piles have $r$ and $s$ stones in them, respectively, you compute $rs$. Show that no matter how you split the piles, the sum of the products computed at each step equals $n(n-1)/2$.

## Hint

Strong induction on $n$. The first split makes piles $r$ and $s$ with $r+s = n$ and contributes $rs$. Then apply the inductive hypothesis to each pile: $rs + r(r-1)/2 + s(s-1)/2 = n(n-1)/2$.

## Solution

Let $P(n)$ be the statement that the sum of the products is $n(n-1)/2$ for a pile of $n$ stones.

**Basis step ($n = 1$).** No split is made and the sum is $0 = 1 \cdot 0/2$.

**Inductive step.** Assume $P(j)$ for all $1 \le j \le k$ and consider a pile of $k+1$ stones. The first split produces piles of $r$ and $s$ stones with $r + s = k+1$ and $1 \le r, s \le k$, contributing $rs$. By the inductive hypothesis the remaining splits of the two piles contribute $r(r-1)/2$ and $s(s-1)/2$. The total is
$$rs + \frac{r(r-1)}{2} + \frac{s(s-1)}{2} = \frac{2rs + r^2 - r + s^2 - s}{2} = \frac{(r+s)^2 - (r+s)}{2} = \frac{(k+1)k}{2},$$
which is $P(k+1)$.

**Conclusion.** By strong induction, the sum always equals $n(n-1)/2$, independently of how the piles are split.
