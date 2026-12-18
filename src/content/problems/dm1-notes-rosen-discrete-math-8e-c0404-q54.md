---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q54"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 54
question_label: "5.4 #36"
points: null
language: "en"
topics:
  - "strong-induction"
  - "counting-rules"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: Exercise 49
    id: dm1-notes-rosen-discrete-math-8e-c0404-q67
  - kind: section
    label: Section 5.3
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 388
    excerpt: '5.3 Recursive Deﬁnitions and Structural Induction ∗ 30. Find the ﬂaw with the following “proof” that an = 1 for all nonnegative integers n, whenever a is a nonzero real number. Basis Step: a0 = 1 is true by the deﬁnition of a0 . Inductive Step: Assume that aj = 1 for all nonnegative integers j with j ≤ k. Then note that ak ⋅ ak 1⋅1 = 1. = 1 ak−1 ∗ 31. Show that strong induction is a valid method of proof by showing that it follows from the well-ordering property. ak+1 ='

---

## Problem

36. Give a recursive algorithm to find the number of partitions of a positive integer based on the recursive definition given in Exercise 49 in Section 5.3.

## Hint

Let $P_{m,n}$ be the number of ways to write $m$ as a sum of positive integers not exceeding $n$. Implement the four cases of the recursive definition of $P_{m,n}$, and read off $P_m = P_{m,m}$.

## Solution

The recursive definition from Exercise 49 of Section 5.3 is

$$P_{m,n} = \begin{cases} 1 & \text{if } m = 1 \\ 1 & \text{if } n = 1 \\ P_{m,m} & \text{if } m < n \\ 1 + P_{m,m-1} & \text{if } m = n > 1 \\ P_{m,n-1} + P_{m-n,n} & \text{if } m > n > 1 \end{cases}$$

and the number of partitions of $m$ is $P_m = P_{m,m}$. The algorithm is

```
procedure P(m, n: positive integers)
    if m = 1 or n = 1 then return 1
    else if m < n then return P(m, m)
    else if m = n then return 1 + P(m, m - 1)
    else return P(m, n - 1) + P(m - n, n)
```

Each recursive call has a smaller pair in the lexicographic order on $(m,n)$ (either $m$ decreases or $m$ stays and $n$ decreases), so the recursion terminates. For example $P(5,5) = 7$ and $P(6,6) = 11$.
