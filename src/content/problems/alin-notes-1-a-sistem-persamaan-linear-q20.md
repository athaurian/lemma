---
id: "alin-notes-1-a-sistem-persamaan-linear-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 1.a Sistem Persamaan Linear"
paper_slug: "alin-notes-1-a-sistem-persamaan-linear"
question_number: 20
question_label: "Matriks bentuk EBT dan penyelesaian SPL"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-a-sistem-persamaan-linear-q20.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 74)"
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 75)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Item 3 is in row echelon form but not reduced row echelon form, since 8 and 3 sit above the leading 1 of the third row."
---

## Problem

Matriks bentuk EBT dan penyelesaian SPL

1.

$$\left(\begin{array}{ccc|c} 1 & 0 & 0 & 8 \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 1 & 2 \end{array}\right)$$

2.

$$\left(\begin{array}{cc|c} 1 & 0 & 5 \\ 0 & 1 & 7 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{array}\right)$$

3.

$$\left(\begin{array}{cccc|c} 1 & 0 & 0 & 8 & 2 \\ 0 & 0 & 1 & 3 & 0 \\ 0 & 0 & 0 & 1 & 4 \end{array}\right)$$

4.

$$\left(\begin{array}{cccc|c} 1 & 0 & 0 & 8 & 0 \\ 0 & 0 & 1 & 3 & 0 \\ 0 & 0 & 0 & 0 & 1 \end{array}\right)$$

## Hint

Read the leading 1 of each row as one solved unknown. Rows of zeros add nothing, and a row $[0 \ \cdots \ 0 \mid 1]$ makes the system inconsistent.

## Solution

**1.** The matrix is in reduced row echelon form and gives $x_1 = 8$, $x_2 = 3$, $x_3 = 2$ directly.

**2.** The matrix has two leading 1s, in the $x_1$ and $x_2$ columns, so $x_1 = 5$ and $x_2 = 7$. The zero rows carry no equation.

**3.** The matrix is in row echelon form but not reduced row echelon form, because $8$ and $3$ sit above the leading $1$ of the third row. Back substitution still works. The last row gives $x_4 = 4$, the second gives $x_3 + 3(4) = 0$, so $x_3 = -12$, and the first gives $x_1 + 8(4) = 2$, so $x_1 = -30$. The variable $x_2$ is free:

$$\{(-30, \ t, \ -12, \ 4) \mid t \in \mathbb{R}\}.$$

**4.** The last row reads $0 = 1$, so the system is inconsistent and has no solution.
