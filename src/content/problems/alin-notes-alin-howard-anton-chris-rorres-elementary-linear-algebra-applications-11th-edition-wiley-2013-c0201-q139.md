---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q139"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 139
question_label: "25"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 220)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A24, Answers to Exercises)"
has_diagram: false
---

## Problem

The first four **Hermite polynomials** [named for the French mathematician Charles Hermite (1822-1901)] are
$$1, \quad 2t, \quad -2 + 4t^2, \quad -12t + 8t^3$$
These polynomials have a wide variety of applications in physics and engineering.

(a) Show that the first four Hermite polynomials form a basis for $P_3$.

(b) Let $B$ be the basis in part (a). Find the coordinate vector of the polynomial
$$\mathbf{p}(t) = -1 - 4t + 8t^2 + 8t^3$$
relative to $B$.

## Hint

The polynomials have degrees $0, 1, 2, 3$, so the coefficient matrix is triangular. For (b), match coefficients.

## Solution

(a) The four polynomials have degrees $0, 1, 2, 3$, so their coefficient vectors in the basis $1, t, t^2, t^3$ form an upper triangular matrix with nonzero diagonal entries. Hence they are linearly independent, and four independent vectors in $P_3$ form a basis.

(b) Write
$$-1 - 4t + 8t^2 + 8t^3 = a(1) + b(2t) + c(-2 + 4t^2) + d(-12t + 8t^3).$$
Matching coefficients:
$$a - 2c = -1, \quad 2b - 12d = -4, \quad 4c = 8, \quad 8d = 8.$$
So $c = 2$, $d = 1$, $a = -1 + 4 = 3$, and $2b = -4 + 12 = 8$ gives $b = 4$. The coordinate vector is $(3, 4, 2, 1)$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 25. (b) $(3, 4, 2, 1)$
