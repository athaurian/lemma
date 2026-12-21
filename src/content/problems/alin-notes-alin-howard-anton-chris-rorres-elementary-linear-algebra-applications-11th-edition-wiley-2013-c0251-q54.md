---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q54"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 54
question_label: "4.8 Exercise 23"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 272 / book p. 258)"
rubric_files: []
references:
  - kind: "problem"
    label: "Exercise 22"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q53"
has_diagram: false
has_illegible: false
---

## Problem

Use the result in Exercise 22 to show that the set of points $(x, y, z)$ in $\mathbb{R}^3$ for which the matrix

$$\begin{bmatrix} x & y & z \\ 1 & x & y \end{bmatrix}$$

has rank 1 is the curve with parametric equations $x = t$, $y = t^2$, $z = t^3$.

## Hint

Rank 1 means the three $2 \times 2$ minors all vanish. Write them out and solve.

## Solution

By Exercise 22, the matrix has rank 2 if and only if some $2 \times 2$ minor is nonzero. Here the second row is $(1, x, y) \neq \mathbf{0}$, so the rank is always at least 1, and rank 1 is equivalent to all three minors vanishing:

$$\begin{vmatrix} x & y \\ 1 & x \end{vmatrix} = x^2 - y = 0, \qquad \begin{vmatrix} x & z \\ 1 & y \end{vmatrix} = xy - z = 0, \qquad \begin{vmatrix} y & z \\ x & y \end{vmatrix} = y^2 - xz = 0.$$

The first two give $y = x^2$ and $z = xy = x^3$. Then $y^2 = x^4 = x \cdot x^3 = xz$, so the third equation is automatic. Hence the point set is exactly

$$\{(t, t^2, t^3) : t \in \mathbb{R}\},$$

the curve $x = t$, $y = t^2$, $z = t^3$.
