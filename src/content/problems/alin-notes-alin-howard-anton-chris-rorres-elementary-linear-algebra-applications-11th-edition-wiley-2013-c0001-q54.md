---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q54"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q54.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 38 / book p. 24)"
rubric_files: []
has_diagram: false
---

## Problem

Determine the values of $a$ for which the system has no solutions, exactly one solution, or infinitely many solutions.

$$\begin{aligned} x + 2y + z &= 2 \\ 2x - 2y + 3z &= 1 \\ x + 2y + (a^2 - 3)z &= a \end{aligned}$$

## Hint

Subtract the first equation from the third: $z$ alone is left multiplied by $a^2 - 4$. Factor and handle $a = 2$ and $a = -2$ separately.

## Solution

The determinant of the coefficient matrix is $-6(a^2 - 4)$, so the system is singular exactly when $a = \pm 2$. Subtracting the first equation from the third gives $(a^2 - 4)z = a - 2$, i.e. $(a - 2)(a + 2)z = a - 2$.

- $a = 2$: the equation becomes $0 = 0$, so $z$ is free and the system has infinitely many solutions.
- $a = -2$: the equation becomes $0 = -4$, so the system has no solutions.
- $a \neq \pm 2$: then $z = \frac{1}{a+2}$ is determined and the first two equations determine $x$ and $y$ uniquely, so there is exactly one solution.