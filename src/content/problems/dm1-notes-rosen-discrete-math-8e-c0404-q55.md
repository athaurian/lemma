---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q55"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 55
question_label: "5.4 #37"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: Exercise 36
    id: dm1-notes-rosen-discrete-math-8e-c0404-q54
  - kind: section
    label: Section 5.3
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 388
    excerpt: '5.3 Recursive Deﬁnitions and Structural Induction ∗ 30. Find the ﬂaw with the following “proof” that an = 1 for all nonnegative integers n, whenever a is a nonzero real number. Basis Step: a0 = 1 is true by the deﬁnition of a0 . Inductive Step: Assume that aj = 1 for all nonnegative integers j with j ≤ k. Then note that ak ⋅ ak 1⋅1 = 1. = 1 ak−1 ∗ 31. Show that strong induction is a valid method of proof by showing that it follows from the well-ordering property. ak+1 ='

---

## Problem

37. Give a recursive algorithm for finding the reversal of a bit string. (See the definition of the reversal of a bit string in the preamble of Exercise 36 in Section 5.3.)

## Hint

The reversal of $w$ is its last symbol followed by the reversal of all but the last symbol, with the empty and one-symbol strings as basis cases.

## Solution

The reversal $w^R$ of a bit string is the string consisting of the symbols of $w$ in reverse order.

```
procedure reverse(w: bit string)
    n := length(w)
    if n <= 1 then return w
    else return substr(w, n, n) , reverse(substr(w, 1, n - 1))
```

Here `substr(w, a, b)` is the substring of $w$ consisting of the symbols in positions $a$ through $b$, and $\cdot$ denotes concatenation. A string of length at most one is its own reversal, and the reversal of $w$ is the last symbol followed by the reversal of the first $n-1$ symbols.
