---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q122"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "linear-transformations"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q122.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 479 / book p. 465)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T : \mathbb{R}^n \to \mathbb{R}^n$ be the linear operator defined by the formula
$$T(x_1, x_2, \dots, x_n) = (a_1x_1, a_2x_2, \dots, a_nx_n)$$
where $a_1, \dots, a_n$ are constants.

(a) Under what conditions will $T$ have an inverse?

(b) Assuming that the conditions determined in part (a) are satisfied, find a formula for $T^{-1}(x_1, x_2, \dots, x_n)$.

## Hint

The matrix of $T$ is diagonal with entries $a_1, \dots, a_n$. A diagonal matrix is invertible exactly when no diagonal entry is zero.

## Solution

(a) $T$ is represented by the diagonal matrix $D = \operatorname{diag}(a_1, \dots, a_n)$. It has an inverse exactly when $D$ is invertible, that is, when $\det D = a_1a_2 \cdots a_n \ne 0$. Equivalently, $T$ has an inverse exactly when all the $a_i$'s are nonzero.

(b) Under that condition, solving $y_i = a_ix_i$ gives $x_i = y_i/a_i$, so
$$T^{-1}(x_1, x_2, \dots, x_n) = \left(\frac{x_1}{a_1}, \frac{x_2}{a_2}, \dots, \frac{x_n}{a_n}\right).$$
