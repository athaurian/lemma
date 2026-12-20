---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q47"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q47.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 115)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-4 the given matrix represents an augmented matrix for a linear system. Write the corresponding set of linear equations for the system, and use Gaussian elimination to solve the linear system. Introduce free parameters as necessary.

$$\begin{bmatrix} 3 & 1 & -2 \\ -9 & -3 & 6 \\ 6 & 2 & 1 \end{bmatrix}$$

## Hint

Reduce the matrix and watch for a row that reads $0 = $ nonzero.

## Solution

The matrix represents

$$\begin{aligned} 3x + y &= -2 \\ -9x - 3y &= 6 \\ 6x + 2y &= 1 \end{aligned}$$

Adding $3$ times the first row to the second gives a row of zeros. Subtracting $2$ times the first row from the third gives

$$\begin{bmatrix} 3 & 1 & -2 \\ 0 & 0 & 0 \\ 0 & 0 & 5 \end{bmatrix}$$

The third row says $0x + 0y = 5$, which is impossible. The system has no solution.
