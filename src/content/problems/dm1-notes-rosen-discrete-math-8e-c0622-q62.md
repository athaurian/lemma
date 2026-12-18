---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q62"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 62
question_label: "62"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)"
has_diagram: false
has_illegible: false
---

## Problem

62. Derive a big-O estimate for the number of integer comparisons needed to count all transitive relations on a set with $n$ elements using the brute force approach of checking every relation of this set for transitivity.

## Hint

Count the relations, then the cost of testing one relation for transitivity with a triple loop.

## Solution

A set with $n$ elements has $n^2$ ordered pairs, hence $2^{n^2}$ relations to examine.

Testing one relation $R$ for transitivity by scanning all triples $(a, b, c)$ costs at most $n^3$ membership tests, each one integer comparison (a few comparisons in practice). A more efficient test computes $R \circ R$ and checks $R \circ R \subseteq R$, which costs $O(n^3)$ as well.

The total number of comparisons is therefore
$$\boxed{O\bigl(n^3 \cdot 2^{n^2}\bigr)}.$$

The exponential factor dominates, so the brute-force approach is practical only for very small $n$.
