---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q62"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 62
question_label: "2.5 #14"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 209)"
has_diagram: false
---

## Problem

Show that if $A$ and $B$ are sets with the same cardinality, then $|A| \le |B|$ and $|B| \le |A|$.

## Hint

A bijection is one-to-one in both directions. Use the bijection itself from $A$ to $B$ and its inverse from $B$ to $A$.

## Solution

If $|A| = |B|$, there is a one-to-one correspondence $f: A \to B$. Then $f$ is a one-to-one function from $A$ to $B$, so $|A| \le |B|$. Its inverse $f^{-1}: B \to A$ is also a bijection, in particular one-to-one, so $|B| \le |A|$.
