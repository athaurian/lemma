---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q53"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q53.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 37 / book p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

Determine the values of $a$ for which the system has no solutions, exactly one solution, or infinitely many solutions.

$$\begin{aligned} x + 2y - 3z &= 4 \\ 3x - y + 5z &= 2 \\ 4x + y + (a^2 - 14)z &= a + 2 \end{aligned}$$

## Hint

The number of solutions changes when the determinant of the coefficient matrix is zero. Compute the determinant as a function of $a$, then examine each exceptional value separately.

## Solution

The determinant of the coefficient matrix is
$$\begin{vmatrix} 1 & 2 & -3 \\ 3 & -1 & 5 \\ 4 & 1 & a^2 - 14 \end{vmatrix} = 7(16 - a^2),$$
so the system is singular exactly when $a = 4$ or $a = -4$.

- $a = 4$: the third row is the sum of the first two rows ($4x + y + 2z$), and the right side $4 + 2 = 6$ matches $a + 2 = 6$. The system has infinitely many solutions.
- $a = -4$: the third row is still the sum of the first two, but the right side is now $-2 \neq 6$. The system has no solutions.
- $a \neq \pm 4$: the determinant is nonzero, so there is exactly one solution.