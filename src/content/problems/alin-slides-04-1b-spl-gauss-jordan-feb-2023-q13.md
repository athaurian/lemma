---
id: "alin-slides-04-1b-spl-gauss-jordan-feb-2023-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (04_1b SPL Gauss-Jordan, Feb 2023)"
paper_slug: "alin-slides-04-1b-spl-gauss-jordan-feb-2023"
question_number: 13
question_label: "Contoh 6"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-04-1b-spl-gauss-jordan-feb-2023-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/04_1b SPL Gauss-Jordan  Feb 2023.pptx (slide 38)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Ciri spl tidak konsisten. Contoh 6.

Diberikan matriks-matriks diperbesar dalam bentuk eselon baris:
$$A = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 1 & 3 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}, \qquad C = \begin{bmatrix} 1 & 2 & 1 & 5 \\ 0 & 1 & 1 & 2 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$

Tentukan spl mana yang tidak konsisten, dan jelaskan ciri matriks augmented dalam bentuk eselon baris dari spl yang tidak konsisten.

## Hint

Read each row as an equation. A row whose coefficients are all zero but whose constant is nonzero has the form $0 = c$ with $c \neq 0$, which no assignment of the unknowns can satisfy.

## Solution

- $A$ is consistent. Its rows give $x_1 = 2$ and $x_2 = 1$, and the two zero rows add $0 = 0$. The solution is $(2, 1)$.
- $B$ is tidak konsisten. Its third row is $[0\ 0\ 1]$, that is $0x_1 + 0x_2 = 1$, an impossibility.
- $C$ is tidak konsisten. Its third row is $[0\ 0\ 0\ 1]$, that is $0x_1 + 0x_2 + 0x_3 = 1$, again impossible.

The criterion is that an echelon-form augmented matrix of an inconsistent system contains a row of the form
$$[\ 0\ \ 0\ \ \cdots\ \ 0\ \ |\ \ c\ ]$$
with $c \neq 0$. Such a row represents $0x_1 + 0x_2 + \cdots + 0x_n = c$, which has no solution.
