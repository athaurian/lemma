---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q61"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 61
question_label: "5.4 #43"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: Exercise 48
    id: dm1-notes-rosen-discrete-math-8e-c0404-q66
  - kind: section
    label: Section 5.3
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 388
    excerpt: '5.3 Recursive Deﬁnitions and Structural Induction ∗ 30. Find the ﬂaw with the following “proof” that an = 1 for all nonnegative integers n, whenever a is a nonzero real number. Basis Step: a0 = 1 is true by the deﬁnition of a0 . Inductive Step: Assume that aj = 1 for all nonnegative integers j with j ≤ k. Then note that ak ⋅ ak 1⋅1 = 1. = 1 ak−1 ∗ 31. Show that strong induction is a valid method of proof by showing that it follows from the well-ordering property. ak+1 ='

---

## Problem

43. Give a recursive algorithm for computing values of the Ackermann function. [Hint: See the preamble to Exercise 48 in Section 5.3.]

## Hint

Translate the four clauses of the definition directly into a procedure. The tricky clause is $A(m-1, A(m, n-1))$, which needs a nested recursive call.

## Solution

Using the version of Ackermann's function defined in the preamble to Exercise 48 in Section 5.3,

$$A(m,n) = \begin{cases} 2n & \text{if } m = 0 \\ 0 & \text{if } m \ge 1 \text{ and } n = 0 \\ 2 & \text{if } m \ge 1 \text{ and } n = 1 \\ A(m-1, A(m, n-1)) & \text{if } m \ge 1 \text{ and } n \ge 2 \end{cases}$$

the algorithm is

```
procedure A(m, n: nonnegative integers)
    if m = 0 then return 2n
    else if n = 0 then return 0
    else if n = 1 then return 2
    else return A(m - 1, A(m, n - 1))
```

The recursive calls have smaller arguments in the lexicographic order on pairs (either $m$ decreases, or $m$ stays and $n$ decreases), so the recursion terminates.
