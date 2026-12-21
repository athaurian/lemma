---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q141"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es34"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q141.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 185 / book p. 171)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27-28, find a general solution of the system, and use that solution to find a general solution of the associated homogeneous system and a particular solution of the given system.

27. $\begin{bmatrix} 3 & 4 & 1 & 2 \\ 6 & 8 & 2 & 5 \\ 9 & 12 & 3 & 10 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} = \begin{bmatrix} 3 \\ 7 \\ 13 \end{bmatrix}$

## Hint

Reduce the augmented matrix: rows 2 and 3 are nearly multiples of row 1, which pins down $x_4$.

## Solution

Use $R_2 - 2R_1$ and $R_3 - 3R_1$:

$$\begin{bmatrix} 3 & 4 & 1 & 2 & 3 \\ 0 & 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 4 & 4 \end{bmatrix}$$

so $x_4 = 1$ and $3x_1 + 4x_2 + x_3 = 1$. With $x_2 = s$, $x_3 = t$: $x_1 = \tfrac{1}{3} - \tfrac{4}{3}s - \tfrac{1}{3}t$.

General solution:

$$\mathbf{x} = \left(\tfrac{1}{3}, 0, 0, 1\right) + s\left(-\tfrac{4}{3}, 1, 0, 0\right) + t\left(-\tfrac{1}{3}, 0, 1, 0\right).$$

Homogeneous general solution: $s\left(-\tfrac{4}{3}, 1, 0, 0\right) + t\left(-\tfrac{1}{3}, 0, 1, 0\right)$; particular solution: $\left(\tfrac{1}{3}, 0, 0, 1\right)$.
