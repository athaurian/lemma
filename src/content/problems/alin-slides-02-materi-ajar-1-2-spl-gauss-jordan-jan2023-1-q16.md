---
id: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (Materi Ajar 1_2, Jan 2023)"
paper_slug: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1"
question_number: 16
question_label: "Contoh 6"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/02_Materi Ajar 1_2 SPL Gauss-Jordan  Jan2023 (1).pdf (p. 49)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Contoh 6: perhatikan matriks-matriks diperbesar berikut (dalam bentuk eselon baris).
$$A = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 1 & 3 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}, \qquad C = \begin{bmatrix} 1 & 2 & 1 & 5 \\ 0 & 1 & 1 & 2 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
Tentukan spl mana yang konsisten dan tentukan penyelesaiannya. Apa ciri matriks augmented dalam bentuk eselon baris dari spl yang tidak konsisten?

## Hint

Translate each row into an equation. A row whose coefficients are all zero but whose constant is nonzero cannot be satisfied.

## Solution

For $A$ the rows are $1x_1 + 0x_2 = 2$, $0x_1 + x_2 = 1$, and two rows $0 = 0$. It is consistent with the unique solution
$$x_1 = 2, \qquad x_2 = 1.$$

For $B$ the rows are $x_1 + x_2 = 3$, $x_2 = 1$, and $0x_1 + 0x_2 = 1$. The last equation is impossible, so $B$ is inconsistent.

For $C$ the rows are $x_1 + 2x_2 + x_3 = 5$, $x_2 + x_3 = 2$, and $0x_1 + 0x_2 + 0x_3 = 1$. Again the last equation is impossible, so $C$ is inconsistent.

The distinguishing feature is a row of the form
$$[\,0\ \ 0\ \ \cdots\ \ 0\ |\ 1\,],$$
which represents $0x_1 + 0x_2 + \cdots + 0x_n = 1$. Since $0 = 1$ is false, such a row makes the system inconsistent.
