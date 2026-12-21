---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q66"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-supp7"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 459 / book p. 445)"
rubric_files: []
has_diagram: false
---

## Problem

14. In each part, suppose that $A$ is a $4 \times 4$ matrix in which $\det(M_j)$ is the determinant of the $j$th principal submatrix of $A$. Determine whether $A$ is positive definite, negative definite, or indefinite.
(a) $\det(M_1) < 0$, $\det(M_2) > 0$, $\det(M_3) < 0$, $\det(M_4) > 0$
(b) $\det(M_1) > 0$, $\det(M_2) > 0$, $\det(M_3) > 0$, $\det(M_4) > 0$
(c) $\det(M_1) < 0$, $\det(M_2) < 0$, $\det(M_3) < 0$, $\det(M_4) < 0$
(d) $\det(M_1) > 0$, $\det(M_2) < 0$, $\det(M_3) > 0$, $\det(M_4) < 0$
(e) $\det(M_1) = 0$, $\det(M_2) < 0$, $\det(M_3) = 0$, $\det(M_4) > 0$
(f) $\det(M_1) = 0$, $\det(M_2) > 0$, $\det(M_3) = 0$, $\det(M_4) = 0$

## Hint

Sylvester's criterion: $A$ is positive definite exactly when all $\det(M_j) > 0$, and negative definite exactly when the signs alternate starting with $\det(M_1) < 0$, that is, $(-1)^j\det(M_j) > 0$ for every $j$. Any other sign pattern is neither, hence indefinite.

## Solution

Apply Sylvester's criterion to the leading principal minors.

- Positive definite requires $\det(M_j) > 0$ for all $j$.
- Negative definite requires $(-1)^j\det(M_j) > 0$ for all $j$, that is $\det(M_1) < 0$, $\det(M_2) > 0$, $\det(M_3) < 0$, $\det(M_4) > 0$.
- Any pattern that satisfies neither is indefinite.

| Part | Signs $(\det M_1, \det M_2, \det M_3, \det M_4)$ | Classification |
| --- | --- | --- |
| (a) | $-,+,-,+$ | negative definite |
| (b) | $+,+,+,+$ | positive definite |
| (c) | $-,-,-,-$ | indefinite |
| (d) | $+,-,+,-$ | indefinite |
| (e) | $0,-,0,+$ | indefinite |
| (f) | $0,+,0,0$ | indefinite |

In (c) and (d) the second minor is negative, which rules out both definiteness patterns. In (e) and (f) the first minor is zero, so $A$ is singular and can be neither positive nor negative definite. In (e) the negative second minor forces one positive and one negative eigenvalue, and in (f) one can only conclude that neither definiteness criterion applies (the data in (f) are in fact impossible for a symmetric matrix, since $a_{11} = 0$ forces $\det(M_2) = -a_{12}^2 \le 0$).
