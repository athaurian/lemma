---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.5, Exercise Set 5.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es55"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 354 / book p. 340)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, use Formulas (11) and (12) to compute the state vector $\mathbf{x}_4$ in two different ways.

$$P = \begin{bmatrix} 0.8 & 0.5 \\ 0.2 & 0.5 \end{bmatrix}, \qquad \mathbf{x}_0 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$$

## Hint

Formula (11) computes each state from the previous one, $\mathbf{x}_k = P\mathbf{x}_{k-1}$, while Formula (12) jumps straight to $\mathbf{x}_k = P^k\mathbf{x}_0$.

## Solution

Formula (11) is $\mathbf{x}_k = P\mathbf{x}_{k-1}$ and Formula (12) is $\mathbf{x}_k = P^k\mathbf{x}_0$.

Iterating Formula (11):
$$\mathbf{x}_1 = \begin{bmatrix} 0.8 \\ 0.2 \end{bmatrix}, \quad \mathbf{x}_2 = \begin{bmatrix} 0.74 \\ 0.26 \end{bmatrix}, \quad \mathbf{x}_3 = \begin{bmatrix} 0.722 \\ 0.278 \end{bmatrix}, \quad \mathbf{x}_4 = \begin{bmatrix} 0.7166 \\ 0.2834 \end{bmatrix}.$$

Using Formula (12), first
$$P^2 = \begin{bmatrix} 0.74 & 0.65 \\ 0.26 & 0.35 \end{bmatrix}, \qquad P^4 = (P^2)^2 = \begin{bmatrix} 0.7166 & 0.7085 \\ 0.2834 & 0.2915 \end{bmatrix},$$
and then
$$\mathbf{x}_4 = P^4\mathbf{x}_0 = \begin{bmatrix} 0.7166 & 0.7085 \\ 0.2834 & 0.2915 \end{bmatrix}\begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} 0.7166 \\ 0.2834 \end{bmatrix},$$
in exact fractions $\mathbf{x}_4 = \begin{bmatrix} 3583/5000 \\ 1417/5000 \end{bmatrix}$. Both formulas give the same vector.
