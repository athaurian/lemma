---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 7-8, find the standard matrix for a single operator that performs the stated succession of operations.

(a) Reflects about the $y$-axis, then expands by a factor of $5$ in the $x$-direction, and then reflects about $y = x$.

(b) Rotates through $30^\circ$ about the origin, then shears by a factor of $-2$ in the $y$-direction, and then expands by a factor of $3$ in the $y$-direction.

## Hint

Multiply the standard matrices in the reverse order of the operations: the matrix of the first operation goes on the right.

## Solution

(a) The three matrices are

$$R_y = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}, \qquad E_x = \begin{bmatrix} 5 & 0 \\ 0 & 1 \end{bmatrix}, \qquad S = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix},$$

where $R_y$ reflects about the $y$-axis, $E_x$ expands in the $x$-direction, and $S$ reflects about $y = x$. The succession $R_y$, then $E_x$, then $S$ has matrix

$$S E_x R_y = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 5 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ -5 & 0 \end{bmatrix}.$$

(b) The three matrices are

$$R = \begin{bmatrix} \sqrt{3}/2 & -1/2 \\ 1/2 & \sqrt{3}/2 \end{bmatrix}, \qquad H = \begin{bmatrix} 1 & 0 \\ -2 & 1 \end{bmatrix}, \qquad E_y = \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix},$$

for the rotation through $30^\circ$, the shear in the $y$-direction by $-2$, and the expansion in the $y$-direction by $3$. The succession $R$, then $H$, then $E_y$ has matrix

$$E_y H R = \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ -2 & 1 \end{bmatrix}\begin{bmatrix} \sqrt{3}/2 & -1/2 \\ 1/2 & \sqrt{3}/2 \end{bmatrix} = \begin{bmatrix} \frac{\sqrt{3}}{2} & -\frac{1}{2} \\ \frac{3}{2} - 3\sqrt{3} & 3 + \frac{3\sqrt{3}}{2} \end{bmatrix}.$$
