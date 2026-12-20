---
id: "alin-notes-1-a-sistem-persamaan-linear-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 1.a Sistem Persamaan Linear"
paper_slug: "alin-notes-1-a-sistem-persamaan-linear"
question_number: 19
question_label: "Konsisten?"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-a-sistem-persamaan-linear-q19.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 73)"
rubric_files: []
has_diagram: false
---

## Problem

Konsisten?

Diberikan

$$\begin{aligned} x_1 + x_2 + 5x_3 &= 0 \\ 2x_1 + 2x_2 + 10x_3 &= 10 \\ 2x_1 + x_2 + 2x_3 &= -4 \end{aligned}$$

## Hint

Reduce the augmented matrix to row echelon form. A row of the form $[0 \ 0 \ \cdots \ 0 \mid 1]$ means the system is inconsistent.

## Solution

$$\left(\begin{array}{ccc|c} 1 & 1 & 5 & 0 \\ 2 & 2 & 10 & 10 \\ 2 & 1 & 2 & -4 \end{array}\right) \xrightarrow{\substack{R_2 \leftarrow R_2 - 2R_1 \\ R_3 \leftarrow R_3 - 2R_1}} \left(\begin{array}{ccc|c} 1 & 1 & 5 & 0 \\ 0 & 0 & 0 & 10 \\ 0 & -1 & -8 & -4 \end{array}\right)$$

$$\xrightarrow{R_2 \leftarrow \tfrac{1}{10}R_2} \left(\begin{array}{ccc|c} 1 & 1 & 5 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & -1 & -8 & -4 \end{array}\right) \xrightarrow{R_3 \leftarrow -R_3} \left(\begin{array}{ccc|c} 1 & 1 & 5 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 1 & 8 & 4 \end{array}\right)$$

Exchange the last two rows to reach the row echelon form

$$\left(\begin{array}{ccc|c} 1 & 1 & 5 & 0 \\ 0 & 1 & 8 & 4 \\ 0 & 0 & 0 & 1 \end{array}\right).$$

The last row reads $0 = 1$, so the system is not consistent (tidak konsisten).
