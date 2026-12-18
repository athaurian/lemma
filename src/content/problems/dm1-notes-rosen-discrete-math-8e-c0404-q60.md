---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q60"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 60
question_label: "5.4 #42"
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
  - kind: lemma
    label: Lemma 1
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 413
    excerpt: LEMMA 1 Two sorted lists with m elements and n elements can be merged into a sorted list using no more than m + n − 1 comparisons. Sometimes two sorted lists of length m and n can be merged using far fewer than m + n − 1 comparisons. For instance, when m = 1, a binary search procedure can be applied to put the one element in the ﬁrst list into the second list. This requires only ⌈log n⌉ comparisons, which is much smaller than m + n − 1 = n, for m = 1. On the other hand, for some values of m and n, Lemma 1 gives the best possible bound. That is, there are lists with m and n elements that cannot be merged using fewer than m + n − 1 comparisons.
  - kind: section
    label: Section 5.2
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 378
    excerpt: '5.2.2 Strong Induction Before we illustrate how to use strong induction, we state this principle again. STRONG INDUCTION To prove that P(n) is true for all positive integers n, where P(n) is a propositional function, we complete two steps: BASIS STEP: We verify that the proposition P(1) is true. INDUCTIVE STEP: We show that the conditional statement [P(1) ∧ P(2) ∧ ⋯ ∧ P(k)] → P(k + 1) is true for all positive integers k. Note that when we use strong induction to prove that P(n) is true for all positive integers n, our inductive hypothesis is the assumption that P(j) is true for j = 1, 2, … , k. That is, the inductive hypothesis includes all k statements P(1), P(2), … , P(k).'

---

## Problem

42. Give a recursive algorithm for triangulating a simple polygon with $n$ sides, using Lemma 1 in Section 5.2.

## Hint

If $n > 3$, draw an interior diagonal. It splits the polygon into two smaller polygons, each with fewer than $n$ sides.

## Solution

Lemma 1 in Section 5.2 states that every simple polygon with at least four sides has an interior diagonal.

```
procedure triangulate(P: simple polygon with n sides)
    if n = 3 then return
    else
        find an interior diagonal ab of P using Lemma 1
        draw ab, splitting P into polygons Q with s sides and R with t sides
        triangulate(Q)
        triangulate(R)
```

Correctness: if $n = 3$, $P$ is already a triangle. If $n \ge 4$, Lemma 1 supplies an interior diagonal. The diagonal splits $P$ into $Q$ and $R$, whose side counts satisfy $3 \le s, t \le n-1$, because each has at least one fewer side than $P$. By strong induction on $n$, the recursive calls triangulate $Q$ and $R$, and together with the diagonal these triangulations triangulate $P$. The recursion terminates because the side count strictly decreases.
