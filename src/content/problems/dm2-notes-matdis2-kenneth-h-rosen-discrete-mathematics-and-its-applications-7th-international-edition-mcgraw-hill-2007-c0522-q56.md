---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q56"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 56
question_label: "Exercise 56"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q56.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 535)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In this exercise we will develop a dynamic programming algorithm for finding the maximum sum of consecutive terms of a sequence of real numbers. That is, given a sequence of real numbers $a_1, a_2, \ldots, a_n$, the algorithm computes the maximum sum $\sum_{i=j}^{k} a_i$ where $1 \le j \le k \le n$.

a) Show that if all terms of the sequence are nonnegative, this problem is solved by taking the sum of all terms. Then, give an example where the maximum sum of consecutive terms is not the sum of all terms.

b) Let $M(k)$ be the maximum of the sums of consecutive terms of the sequence ending at $a_k$. That is, $M(k) = \max_{1 \le j \le k} \sum_{i=j}^{k} a_i$. Explain why the recurrence relation $M(k) = \max(M(k-1) + a_k, a_k)$ holds for $k = 2, \ldots, n$.

c) Use part (b) to develop a dynamic programming algorithm for solving this problem.

d) Show each step your algorithm from part (c) uses to find the maximum sum of consecutive terms of the sequence $2, -3, 4, 1, -2, 3$.

e) Show that the worst-case complexity in terms of the number of additions and comparisons of your algorithm from part (c) is linear.

## Hint

A block ending at $a_k$ is either the single term $a_k$ or a block ending at $a_{k-1}$ with $a_k$ appended.

## Solution

a) If all terms are nonnegative, then for any $1 \le j \le k \le n$,
$$\sum_{i=j}^{k} a_i \le \sum_{i=1}^{n} a_i,$$
and the whole sequence is itself a consecutive block, so the maximum equals the sum of all terms. For a counterexample with negative terms, the sequence $2, -3, 4$ has total $3$, but the block $4$ has sum $4$.

b) A consecutive block ending at $a_k$ either is the single term $a_k$, or consists of a consecutive block ending at $a_{k-1}$ with $a_k$ appended. The best of the first type is $a_k$, and the best of the second type is $M(k-1) + a_k$. Hence
$$M(k) = \max(M(k-1) + a_k, a_k).$$

c) Algorithm:

1. Set $M := a_1$ and $\mathit{best} := a_1$.
2. For $k = 2$ to $n$: set $M := \max(M + a_k, a_k)$ and $\mathit{best} := \max(\mathit{best}, M)$.
3. Return $\mathit{best}$.

d) For $2, -3, 4, 1, -2, 3$:

| $k$ | $a_k$ | $M(k-1) + a_k$ | $a_k$ | $M(k)$ | best |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | - | - | 2 | 2 |
| 2 | -3 | -1 | -3 | -1 | 2 |
| 3 | 4 | 3 | 4 | 4 | 4 |
| 4 | 1 | 5 | 1 | 5 | 5 |
| 5 | -2 | 3 | -2 | 3 | 5 |
| 6 | 3 | 6 | 3 | 6 | 6 |

The maximum sum is $6$, attained by the block $4, 1, -2, 3$.

e) The loop runs $n - 1$ times and each iteration performs one addition and two comparisons, so the algorithm uses $O(n)$ operations, that is, linear time (and $O(1)$ extra space).
