---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q067"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 67
question_label: "67"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that if $A_1, A_2, \ldots, A_n$ are sets where $n \ge 2$, and for all pairs of integers $i$ and $j$ with $1 \le i < j \le n$, either $A_i$ is a subset of $A_j$ or $A_j$ is a subset of $A_i$, then there is an integer $i$, $1 \le i \le n$, such that $A_i$ is a subset of $A_j$ for all integers $j$ with $1 \le j \le n$.

## Hint

Induct on $n$. From $A_1,\ldots,A_k$ get a smallest $A_{i_0}$ by the inductive hypothesis, then compare it with $A_{k+1}$.

## Solution

Let $P(n)$ be the statement for $n \ge 2$ sets that are pairwise nested.

**Basis step ($n = 2$).** If $A_1 \subseteq A_2$ take $i = 1$, otherwise $A_2 \subseteq A_1$ and take $i = 2$.

**Inductive step.** Assume $P(k)$ and let $A_1, \ldots, A_{k+1}$ be pairwise nested. The first $k$ sets are pairwise nested, so by the inductive hypothesis there is $i_0 \le k$ with $A_{i_0} \subseteq A_j$ for all $j \le k$. By the hypothesis, either $A_{i_0} \subseteq A_{k+1}$, in which case $i = i_0$ works for all $j$, or $A_{k+1} \subseteq A_{i_0}$, in which case $A_{k+1} \subseteq A_{i_0} \subseteq A_j$ for all $j \le k$ and $i = k+1$ works. This proves $P(k+1)$.

**Conclusion.** By mathematical induction, $P(n)$ holds for every $n \ge 2$.
