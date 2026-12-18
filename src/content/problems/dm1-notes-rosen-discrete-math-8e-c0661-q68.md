---
id: "dm1-notes-rosen-discrete-math-8e-c0661-q68"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0661"
question_number: 68
question_label: "Exercise 68*"
points: null
language: "en"
topics:
  - "counting-rules"
  - "functions-and-sequences"
proposed_topics:
  - "bell-numbers"
  - "equivalence-relations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 673 / book p. 650)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: theorem
    label: Theorem 2
    source: Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 668
    excerpt: THEOREM 2 Let R be an equivalence relation on a set S. Then the equivalence classes of R form a partition of S. Conversely, given a partition {Ai ∣ i ∈ I} of the set S, there is an equivalence relation R that has the sets Ai , i ∈ I, as its equivalence classes.

---

## Problem

Let $p(n)$ denote the number of different equivalence relations on a set with $n$ elements (and by Theorem 2 the number of partitions of a set with $n$ elements). Show that $p(n)$ satisfies the recurrence relation
$$p(n) = \sum_{j=0}^{n-1} C(n - 1, j)\,p(n - j - 1)$$
and the initial condition $p(0) = 1$. (Note: The numbers $p(n)$ are called Bell numbers after the American mathematician E. T. Bell.)

## Hint

Look at the block containing one fixed element, say element 1, of an $n$-element set. Choose its other members, then partition what is left.

## Solution

For $n = 0$, the empty set has exactly one partition, the empty collection of blocks, so $p(0) = 1$.

For $n \ge 1$, consider a partition of the set $\{1, 2, \ldots, n\}$ and let $B$ be the block containing 1. Suppose $B$ contains $j$ elements besides 1, where $0 \le j \le n - 1$.

- The $j$ other elements of $B$ can be chosen from the remaining $n - 1$ elements in $C(n - 1, j)$ ways.
- The remaining $n - 1 - j$ elements are partitioned arbitrarily, which can be done in $p(n - 1 - j)$ ways.

Every partition is counted exactly once by its value of $j$, so summing over $j$ gives
$$p(n) = \sum_{j=0}^{n-1} C(n - 1, j)\,p(n - j - 1).$$
