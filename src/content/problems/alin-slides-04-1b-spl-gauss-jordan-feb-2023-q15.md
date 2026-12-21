---
id: "alin-slides-04-1b-spl-gauss-jordan-feb-2023-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (04_1b SPL Gauss-Jordan, Feb 2023)"
paper_slug: "alin-slides-04-1b-spl-gauss-jordan-feb-2023"
question_number: 15
question_label: "Latihan 4"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-04-1b-spl-gauss-jordan-feb-2023-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/04_1b SPL Gauss-Jordan  Feb 2023.pptx (slide 42)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Each matrix is an augmented matrix, so a 3x3 matrix represents two unknowns."
---

## Problem

Latihan 4. Tentukan spl konsisten dengan satu penyelesaian, tak hingga banyak penyelesaian, dan tidak konsisten.

$$G = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}, \qquad A = \begin{bmatrix} 1 & 0 & 0 & 8 \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 1 & 2 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 0 & 0 & 1 \\ 0 & 1 & 2 & 3 \\ 0 & 0 & 0 & 1 \end{bmatrix}$$

$$C = \begin{bmatrix} 1 & 2 & 4 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}, \qquad F = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}, \qquad D = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 3 \\ 0 & 0 & 0 \end{bmatrix}, \qquad E = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$$

## Hint

Count the unknowns as the number of columns minus one. Then look for a row $[0\ \cdots\ 0\ |\ c]$ with $c \neq 0$, and for coefficient columns without a leading 1.

## Solution

- $G$: tidak konsisten. The second row is $0x_1 + 0x_2 = 1$.
- $A$: satu penyelesaian. The rows give $x_1 = 8$, $x_2 = 3$, $x_3 = 2$.
- $B$: tidak konsisten. The last row is $0x_1 + 0x_2 + 0x_3 = 1$.
- $C$: tak hingga banyak penyelesaian. The equation is $x_1 + 2x_2 = 4$, so $x_1 = 4 - 2x_2$ with $x_2$ free.
- $F$: tidak konsisten. There are two unknowns and the third row is $0x_1 + 0x_2 = 1$.
- $D$: satu penyelesaian. The rows give $x_1 = 2$, $x_2 = 3$.
- $E$: tidak konsisten. The second row is $0x_1 + 0x_2 = 1$.
