---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex64"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "vector-spaces"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 401 / book p. 387)"
rubric_files: []
has_diagram: false
---

## Problem

26. Let $W$ be the line with parametric equations
$$x = 2t, \quad y = -t, \quad z = 4t$$
(a) Find a basis for $W$.
(b) Find the standard matrix for the orthogonal projection on $W$.

## Hint

A line through the origin is spanned by its direction vector $d$. The projection onto $\operatorname{span}\{d\}$ has matrix $P = \dfrac{dd^T}{d^Td}$.

## Solution

(a) Every point of $W$ has the form $t(2,-1,4)$, so the single nonzero vector $d = (2,-1,4)$ spans $W$ and $\{d\}$ is a basis.

(b) For a unit vector $u = d/\|d\|$, the orthogonal projection of $x$ on $W$ is $(x \cdot u)u = u(u \cdot x) = (uu^T)x$, so $P = \dfrac{dd^T}{d^Td}$. Here $d^Td = 4 + 1 + 16 = 21$ and
$$P = \frac{1}{21}\begin{bmatrix} 4 & -2 & 8 \\ -2 & 1 & -4 \\ 8 & -4 & 16 \end{bmatrix}.$$
One checks that $P$ is symmetric and idempotent, that $Pd = d$, and that $P$ kills every vector orthogonal to $d$.
