---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.2, Exercise Set 10.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es102"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 553 / book p. 539)"
rubric_files: []
has_diagram: false
---

## Problem

For Example 5 from the Bakhshali Manuscript:

(a) Express Equations (5) as a homogeneous linear system of three equations in four unknowns ($x$, $y$, $z$, and $K$) and show that the solution set has one arbitrary parameter.

(b) Find the smallest solution for which all four variables are positive integers.

(c) Show that the solution given in Example 5 is included among your solutions.

## Hint

The equations are $5x + y + z = K$, $x + 7y + z = K$, and $x + y + 8z = K$. Subtract $x + y + z$ from each to see $4x = 6y = 7z$.

## Solution

(a) Bringing everything to one side gives the homogeneous system
$$\begin{aligned} 5x + y + z - K &= 0, \\ x + 7y + z - K &= 0, \\ x + y + 8z - K &= 0. \end{aligned}$$
Its coefficient matrix is
$$\begin{bmatrix} 5 & 1 & 1 & -1 \\ 1 & 7 & 1 & -1 \\ 1 & 1 & 8 & -1 \end{bmatrix},$$
which has rank 3 (for instance its first three columns form a matrix with determinant $5(56-1) - 1(8-1) + 1(1-7) = 275 - 7 - 6 = 262 \neq 0$). Three independent equations in four unknowns leave $4 - 3 = 1$ free parameter.

(b) Subtracting $x + y + z$ from both sides of each equation gives $4x = 6y = 7z = K - (x + y + z) = t$. Thus
$$x = \frac{t}{4}, \quad y = \frac{t}{6}, \quad z = \frac{t}{7}, \quad K = x + y + z + t = \frac{131t}{84}.$$
For $x, y, z$ to be integers, $t$ must be divisible by $4$, $6$, and $7$, so $t = 84s$ with $s$ a positive integer. Then
$$(x, y, z, K) = s(21, 14, 12, 131),$$
and the smallest positive integer solution is $(21, 14, 12, 131)$ at $s = 1$.

(c) Example 5 gives $(x, y, z, K) = (42, 28, 24, 262)$, which is $s = 2$ in the family above.
