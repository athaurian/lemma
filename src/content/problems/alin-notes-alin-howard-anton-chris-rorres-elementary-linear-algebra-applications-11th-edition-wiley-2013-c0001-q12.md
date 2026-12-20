---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex11"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 23 / book p. 9)"
rubric_files: []
has_diagram: false
---

## Problem

Under what conditions on $a$ and $b$ will the following linear system have no solutions, one solution, infinitely many solutions?

$$\begin{aligned} 2x - 3y &= a \\ 4x - 6y &= b \end{aligned}$$

## Hint

Multiply the first equation by 2 and compare it with the second. The coefficient matrix is singular, so a unique solution is impossible.

## Solution

Twice the first equation is $4x - 6y = 2a$. The second equation has the same left side, so:

- If $b = 2a$, the two equations are identical and there are infinitely many solutions, $x = \frac{a + 3t}{2},\ y = t$.
- If $b \neq 2a$, the equations demand different constants for the same left side, so there are no solutions.

There is never exactly one solution, because the rows of the coefficient matrix are proportional (its determinant is $2 \cdot (-6) - (-3) \cdot 4 = 0$).