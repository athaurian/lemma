---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q74"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 74
question_label: "4.6 Exercise 9"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q74.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 268 / book p. 254)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the dimension of each of the following vector spaces.

a. The vector space of all diagonal $n \times n$ matrices.

b. The vector space of all symmetric $n \times n$ matrices.

c. The vector space of all upper triangular $n \times n$ matrices.

## Hint

Count the entries that can be chosen freely.

## Solution

**a.** A diagonal matrix is determined by its $n$ diagonal entries, so the dimension is $n$.

**b.** A symmetric matrix is determined by its entries on and above the diagonal, of which there are $n + (n - 1) + \cdots + 1 = \frac{n(n+1)}{2}$. Hence the dimension is $\frac{n(n+1)}{2}$.

**c.** An upper triangular matrix is determined by its entries on and above the diagonal, so the dimension is again $\frac{n(n+1)}{2}$.
