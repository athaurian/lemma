---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex64"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 401 / book p. 387)"
rubric_files: []
has_diagram: false
---

## Problem

28. Show that if $\mathbf{w} = (a, b, c)$ is a nonzero vector, then the standard matrix for the orthogonal projection of $R^3$ onto the line $\operatorname{span}\{\mathbf{w}\}$ is
$$P = \frac{1}{a^2 + b^2 + c^2}\begin{bmatrix} a^2 & ab & ac \\ ab & b^2 & bc \\ ac & bc & c^2 \end{bmatrix}$$

## Hint

Write the projection on a line as $(x \cdot u)u$ with $u$ a unit vector along the line, and read off its matrix.

## Solution

Let $u = \mathbf{w}/\|\mathbf{w}\|$, which is a unit vector because $\mathbf{w} \neq 0$. For any $x$,
$$\operatorname{proj}_{\operatorname{span}\{\mathbf{w}\}} x = (x \cdot u)u = u(u^T x) = (uu^T)x.$$
Hence the standard matrix is
$$P = uu^T = \frac{\mathbf{w}\mathbf{w}^T}{\mathbf{w}^T\mathbf{w}} = \frac{1}{a^2+b^2+c^2}\begin{bmatrix} a^2 & ab & ac \\ ab & b^2 & bc \\ ac & bc & c^2 \end{bmatrix}.$$
The denominator is nonzero since $\mathbf{w} \neq 0$.
