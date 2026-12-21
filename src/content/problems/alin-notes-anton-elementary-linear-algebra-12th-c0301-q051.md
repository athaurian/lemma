---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q051"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 51
question_label: "Chapter 4 Supplementary Exercise 4"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q051.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 303 / book p. 289)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Express $(4a, a - b, a + 2b)$ as a linear combination of $(4, 1, 1)$ and $(0, -1, 2)$.

b. Express $(3a + b + 3c, -a + 4b - c, 2a + b + 2c)$ as a linear combination of $(3, -1, 2)$ and $(1, 4, 1)$.

c. Express $(2a - b + 4c, 3a - c, 4b + c)$ as a linear combination of three nonzero vectors.

## Hint

Match the parameters: look for coefficients of the given vectors that reproduce each component, treating $a$, $b$, $c$ as scalars.

## Solution

**a.**
$$(4a,\ a - b,\ a + 2b) = a(4, 1, 1) + b(0, -1, 2).$$

**b.** Write $(3a + b + 3c, -a + 4b - c, 2a + b + 2c) = x(3, -1, 2) + y(1, 4, 1)$. The first and third components give $3x + y = 3a + b + 3c$ and $2x + y = 2a + b + 2c$. Subtracting, $x = a + c$, and then $y = b$. Check with the second component: $-(a + c) + 4b = -a + 4b - c$. Hence
$$(3a + b + 3c,\ -a + 4b - c,\ 2a + b + 2c) = (a + c)(3, -1, 2) + b(1, 4, 1).$$

**c.** One possible answer is
$$(2a - b + 4c,\ 3a - c,\ 4b + c) = a(2, 3, 0) + b(-1, 0, 4) + c(4, -1, 1),$$
and the three vectors $(2, 3, 0)$, $(-1, 0, 4)$, $(4, -1, 1)$ are nonzero.
