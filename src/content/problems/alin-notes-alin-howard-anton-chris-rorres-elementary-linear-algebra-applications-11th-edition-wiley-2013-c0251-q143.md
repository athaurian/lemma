---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q143"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 143
question_label: "4.10 Exercise T1"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q143.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 293 / book p. 279)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

T1. (a) Find the standard matrix for the linear operator on $\mathbb{R}^3$ that performs a counterclockwise rotation of $47^{\circ}$ about the $x$-axis, followed by a counterclockwise rotation of $68^{\circ}$ about the $y$-axis, followed by a counterclockwise rotation of $33^{\circ}$ about the $z$-axis.

(b) Find the image of the point $(1, 1, 1)$ under the operator in part (a).

## Hint

The standard matrix is $R_z(33^{\circ})R_y(68^{\circ})R_x(47^{\circ})$: the last rotation listed is applied last, so it is the leftmost factor.

## Solution

**(a)** With $\theta_x = 47^{\circ}$, $\theta_y = 68^{\circ}$, and $\theta_z = 33^{\circ}$,

$$M = R_z(33^{\circ})R_y(68^{\circ})R_x(47^{\circ}) \approx \begin{bmatrix} 0.3142 & 0.1973 & 0.9286 \\ 0.2040 & 0.9413 & -0.2690 \\ -0.9272 & 0.2740 & 0.2555 \end{bmatrix}$$

(entries rounded to four decimal places).

**(b)**

$$M\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} \approx \begin{bmatrix} 1.4401 \\ 0.8763 \\ -0.3977 \end{bmatrix}.$$
