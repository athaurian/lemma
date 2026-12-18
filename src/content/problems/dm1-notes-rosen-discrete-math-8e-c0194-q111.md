---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q111"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 111
question_label: "2.6 #22"
points: null
language: "en"
topics:
  - "sets"
proposed_topics:
  - "matrices"
  - "matrix-arithmetic"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 217)"
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0194-q106
has_diagram: false
audit_notes:
  - "Matrices are outside the locked dm1 taxonomy, so the closest slug (sets) is used and matrices is proposed."
---

## Problem

Let $A$ be a matrix. Show that the matrix $AA^t$ is symmetric. [Hint: Show that this matrix equals its transpose with the help of Exercise 17b.]

## Hint

A matrix $M$ is symmetric when $M^t = M$. Use $(AA^t)^t = (A^t)^t A^t$.

## Solution

By Exercise 17b, $(AA^t)^t = (A^t)^t A^t$. By Exercise 16, $(A^t)^t = A$. Hence

$$
(AA^t)^t = A A^t.
$$

The matrix equals its transpose, so it is symmetric.
