---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q236"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 236
question_label: "6.4 Exercise 28"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that if $w = (a, b, c)$ is a nonzero vector, then the standard matrix for the orthogonal projection of $R^3$ onto the line $\operatorname{span}\{w\}$ is

$$P = \frac{1}{a^2+b^2+c^2}\begin{bmatrix} a^2 & ab & ac \\ ab & b^2 & bc \\ ac & bc & c^2 \end{bmatrix}.$$

## Hint

For a unit vector $q$, the projection on $\operatorname{span}\{q\}$ is $qq^T$.

## Solution

Let $q = \frac{1}{\|w\|}w$ with $\|w\|^2 = a^2+b^2+c^2$. The projection of $x$ on $\operatorname{span}\{w\}$ is $(x\cdot q)q = q(q^Tx) = (qq^T)x$, so the standard matrix is

$$qq^T = \frac{1}{\|w\|^2}ww^T = \frac{1}{a^2+b^2+c^2}\begin{bmatrix} a^2 & ab & ac \\ ab & b^2 & bc \\ ac & bc & c^2 \end{bmatrix}.$$
