---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q43"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 43
question_label: "4.8 Exercise 12"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q43.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 271 / book p. 257)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T: \mathbb{R}^2 \to \mathbb{R}^3$ be the linear transformation defined by the formula

$$T(x_1, x_2) = (x_1 + 3x_2,\ x_1 - x_2,\ x_1).$$

(a) Find the rank of the standard matrix for $T$.

(b) Find the nullity of the standard matrix for $T$.

## Hint

The standard matrix has columns $T(\mathbf{e}_1)$ and $T(\mathbf{e}_2)$. Count its pivots.

## Solution

The standard matrix is

$$A = \begin{bmatrix} 1 & 3 \\ 1 & -1 \\ 1 & 0 \end{bmatrix}.$$

Its two columns are not scalar multiples, so they are linearly independent and $\operatorname{rank}(A) = 2$.

By rank-nullity, $\operatorname{nullity}(A) = 2 - 2 = 0$. Equivalently, $T(x_1, x_2) = \mathbf{0}$ forces $x_1 = 0$ from the third component and then $3x_2 = 0$ from the first, so the kernel is trivial.
