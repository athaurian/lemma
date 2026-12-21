---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 7-8, find the standard matrix for a single operator that performs the stated succession of operations.

(a) Compresses by a factor of $1/2$ in the $x$-direction, then expands by a factor of $5$ in the $y$-direction.

(b) Expands by a factor of $5$ in the $y$-direction, then shears by a factor of $2$ in the $y$-direction.

(c) Reflects about $y = x$, then rotates through an angle of $180^\circ$ about the origin.

## Hint

The standard matrix of a succession is the product of the standard matrices, with the matrix of the first operation on the right.

## Solution

(a) The compression is $C = \begin{bmatrix} 1/2 & 0 \\ 0 & 1 \end{bmatrix}$ and the expansion is $E = \begin{bmatrix} 1 & 0 \\ 0 & 5 \end{bmatrix}$. Performing $C$ first gives

$$EC = \begin{bmatrix} 1 & 0 \\ 0 & 5 \end{bmatrix}\begin{bmatrix} 1/2 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1/2 & 0 \\ 0 & 5 \end{bmatrix}.$$

(b) The shear in the $y$-direction by $2$ has matrix $S = \begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}$, and the expansion is $E = \begin{bmatrix} 1 & 0 \\ 0 & 5 \end{bmatrix}$. Performing $E$ first gives

$$SE = \begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 5 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 2 & 5 \end{bmatrix}.$$

(c) Reflection about $y = x$ is $R = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ and rotation through $180^\circ$ is $T = \begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}$. Performing $R$ first gives

$$TR = \begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix},$$

which is the reflection about the line $y = -x$.
