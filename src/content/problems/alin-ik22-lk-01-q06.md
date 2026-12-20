---
id: "alin-ik22-lk-01-q06"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 1 - Sistem Persamaan Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-01"
question_number: 6
question_label: "6"
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
correct_choice:
  - "BENAR"
  - "BENAR"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK1_SPL-Pendahuluan Feb 2023-LS KMJ.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Statement 6.2 does not say whether the matrix is augmented. It is read as the augmented matrix of a system in two unknowns, the only reading under which a matrix can \"mempunyai solusi\". Read as a coefficient matrix for three unknowns it would have a free variable, but then the sentence would not be about a system with a solution."
---

## Problem

Cermati kalimat berikut ini. Tentukan benar atau salah. Jika salah, tunjukkan kesalahannya. Jika benar jelaskan.

1. Spl yang memiliki 3 *unknown* dan terdiri atas 2 persamaan pasti tidak mempunyai solusi tunggal.

2. Matriks $\begin{pmatrix} 2 & 0 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{pmatrix}$ mempunyai solusi tunggal.

## Hint

Count pivots against unknowns. A unique solution needs a pivot in every unknown column and no contradictory row.

## Solution

1. **BENAR.** Let $A$ be the $2 \times 3$ coefficient matrix. Then $\operatorname{rank}(A) \le 2 < 3$, so at least one of the three unknowns is free whenever the system is consistent. A consistent system therefore has infinitely many solutions, and an inconsistent one has none, so exactly one solution is impossible. For example, $x_1 + x_2 + x_3 = 0$ and $x_1 - x_2 + x_3 = 0$ have infinitely many solutions, while $x_1 + x_2 + x_3 = 0$ and $x_1 + x_2 + x_3 = 1$ have none.

2. **BENAR.** A matrix alone has no solution, so the sentence is read as the system represented by its augmented matrix, with the two unknowns $x_1$ and $x_2$.

$$\left[\begin{array}{cc|c} 2 & 0 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{array}\right]$$

The rows say $2x_1 = 1$, $x_2 = 2$, and $0 = 0$. Hence $x_1 = \tfrac{1}{2}$ and $x_2 = 2$, a unique solution. Each unknown column has a pivot, no unknown is free, and the zero row is the consistent equation $0 = 0$, not a contradiction.
