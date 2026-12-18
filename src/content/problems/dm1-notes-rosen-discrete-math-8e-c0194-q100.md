---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q100"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 100
question_label: "2.6 #11"
points: null
language: "en"
topics:
  - "sets"
proposed_topics:
  - "matrices"
  - "matrix-arithmetic"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 217)"
has_diagram: false
audit_notes:
  - "Matrices are outside the locked dm1 taxonomy, so the closest slug (sets) is used and matrices is proposed."
---

## Problem

What do we know about the sizes of the matrices $A$ and $B$ if both of the products $AB$ and $BA$ are defined?

## Hint

Write $A$ as $m \times n$ and $B$ as $r \times s$ and impose both compatibility conditions.

## Solution

Suppose $A$ is $m \times n$ and $B$ is $r \times s$.

$AB$ is defined only when $n = r$ (columns of $A$ equal rows of $B$). $BA$ is defined only when $s = m$ (columns of $B$ equal rows of $A$).

Hence $A$ is $\boxed{m \times n}$ and $B$ is $\boxed{n \times m}$: the two matrices have interchanged dimensions, and both products are square, $AB$ of size $m \times m$ and $BA$ of size $n \times n$.
