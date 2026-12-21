---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q140"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 140
question_label: "26"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q140.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 220)"
rubric_files: []
has_diagram: false
---

## Problem

The first four **Laguerre polynomials** [named for the French mathematician Edmond Laguerre (1834-1886)] are
$$1, \quad 1 - t, \quad 2 - 4t + t^2, \quad 6 - 18t + 9t^2 - t^3$$

(a) Show that the first four Laguerre polynomials form a basis for $P_3$.

(b) Let $B$ be the basis in part (a). Find the coordinate vector of the polynomial
$$\mathbf{p}(t) = -10t + 9t^2 - t^3$$
relative to $B$.

## Hint

Their degrees are $0, 1, 2, 3$. For (b), match coefficients of $1, t, t^2, t^3$.

## Solution

(a) The polynomials have degrees $0, 1, 2, 3$, so the coefficient matrix is triangular with nonzero diagonal entries. They are linearly independent and hence form a basis for $P_3$.

(b) Write
$$-10t + 9t^2 - t^3 = a(1) + b(1 - t) + c(2 - 4t + t^2) + d(6 - 18t + 9t^2 - t^3).$$
Matching coefficients:
$$a + b + 2c + 6d = 0, \quad -b - 4c - 18d = -10, \quad c + 9d = 9, \quad -d = -1.$$
So $d = 1$, $c = 0$, $b = 10 - 18 = -8$, and $a = -8 + 6 = 2$. The coordinate vector is $(2, -8, 0, 1)$.
