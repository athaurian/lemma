---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q19.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
---

## Problem

In accordance with part (c) of Theorem 4.11.1, show that multiplication by the invertible matrix

$$A = \begin{bmatrix} 3 & 2 \\ 1 & 1 \end{bmatrix}$$

maps the parallel lines $y = 3x + 1$ and $y = 3x - 2$ into parallel lines.

## Hint

Parametrize each line, apply $A$, and compare the direction vectors of the two images.

## Solution

A point of the first line is $(x, 3x + 1)$. Its image is

$$A\begin{bmatrix} x \\ 3x + 1 \end{bmatrix} = \begin{bmatrix} 3x + 2(3x + 1) \\ x + (3x + 1) \end{bmatrix} = \begin{bmatrix} 9x + 2 \\ 4x + 1 \end{bmatrix}.$$

A point of the second line is $(x, 3x - 2)$, with image

$$A\begin{bmatrix} x \\ 3x - 2 \end{bmatrix} = \begin{bmatrix} 3x + 2(3x - 2) \\ x + (3x - 2) \end{bmatrix} = \begin{bmatrix} 9x - 4 \\ 4x - 2 \end{bmatrix}.$$

Both images are lines with direction vector $(9, 4)$, so they are parallel. They are also distinct: the first satisfies $4X - 9Y = -1$ and the second satisfies $4X - 9Y = 2$.

Since $\det A = 3 \cdot 1 - 2 \cdot 1 = 1 \ne 0$, this is exactly the behavior guaranteed by part (c) of Theorem 4.11.1.
