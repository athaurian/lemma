---
id: "alin-notes-2-b-inverse-matriks-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.b Inverse Matriks"
paper_slug: "alin-notes-2-b-inverse-matriks"
question_number: 10
question_label: "Latihan"
points: null
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.b Inverse Matriks.pdf (p. 48)"
rubric_files: []
has_diagram: false
---

## Problem

- Ada berapa metode penyelesaian spl yang Anda kuasai dengan baik? Sebutkan kelebihan dan kekurangan masing-masing.
- Diberikan spl $Ax = b$, $A$ matriks persegi. Apakah selalu dapat diselesaikan dengan menggunakan inverse matriks koefisien?

## Hint

For the first question, compare the methods you have used so far by cost and by the shape of the systems they handle. For the second, think about what happens when $A$ is singular.

## Solution

**Metode-metode utama.** The standard methods are:

1. **Eliminasi-substitusi.** Reduce one equation to express one unknown, substitute into the others, then back-substitute. It is easy to understand and needs no matrix machinery, but it becomes bookkeeping-heavy as the number of unknowns grows.
2. **Metode geometris.** Plot the equations and read off the intersection. It gives a clear picture and shows immediately when there is no solution or a whole line of solutions, but it is practical only for two or three unknowns and is imprecise by hand.
3. **Eliminasi Gauss.** Reduce the augmented matrix to row echelon form and back-substitute. It works for every size and every shape of system, it is cheap, and it also detects inconsistency. It still needs a back-substitution pass.
4. **Eliminasi Gauss-Jordan.** Reduce the augmented matrix all the way to reduced row echelon form, so the solution is read directly. It is convenient and uniform, at the price of a few more row operations than Gauss.
5. **Inverse matrix.** Solve $A\mathbf{x} = \mathbf{b}$ as $\mathbf{x} = A^{-1}\mathbf{b}$. It is conceptually clean and useful when the same $A$ is used with many right-hand sides, but it only works for square invertible $A$ and computing $A^{-1}$ costs more than elimination.
6. **Cramer's rule.** Express each unknown as a ratio of determinants. It is elegant for small systems and for symbolic work, but it is expensive for large ones.

Which methods one has "mastered" is a personal matter, but Gauss elimination and Gauss-Jordan cover the widest range of systems, while the inverse method is the most convenient when $A^{-1}$ is already known or needed repeatedly.

**Second question.** No, not always. The inverse method requires $A$ to be square and invertible. If $A$ is singular, $A^{-1}$ does not exist and the method cannot be used. The system may then be inconsistent or have infinitely many solutions. For example, with $A = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$:

- $\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} 2 \\ 3 \end{pmatrix}$ has no solution, because the two equations contradict each other.
- $\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} 2 \\ 2 \end{pmatrix}$ has infinitely many solutions, $x_2 = 2 - x_1$ with $x_1$ free.

In both cases elimination still applies, even though the inverse does not.