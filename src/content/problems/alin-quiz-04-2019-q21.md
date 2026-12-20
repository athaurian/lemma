---
id: "alin-quiz-04-2019-q21"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 21
question_label: "21"
points: 2.86
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 10)"
rubric_files: []
has_diagram: false
---

## Problem

Jika $A$ dan $B$ similar, maka $A$ dan $B$ mempunyai vektor-vektor eigen yang sama.

## Hint

Similarity preserves eigenvalues, not eigenvectors. See how $B = P^{-1} A P$ acts on $P^{-1}\mathbf{v}$.

## Solution

The statement is **False**. If $A\mathbf{v} = \lambda\mathbf{v}$ and $B = P^{-1} A P$, then

$$B(P^{-1}\mathbf{v}) = P^{-1} A \mathbf{v} = \lambda (P^{-1}\mathbf{v}),$$

so eigenvectors of $B$ are $P^{-1}$ applied to eigenvectors of $A$, and need not equal them. For example, take

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}, \qquad P = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}, \qquad B = P^{-1} A P = \begin{bmatrix} 1 & -1 \\ 0 & 2 \end{bmatrix}.$$

For $\lambda = 2$, $A$ has eigenvector $\begin{bmatrix} 0 \\ 1 \end{bmatrix}$, while $B$ has eigenvector $\begin{bmatrix} 1 \\ -1 \end{bmatrix}$. The vector $\begin{bmatrix} 0 \\ 1 \end{bmatrix}$ is not an eigenvector of $B$, since $B\begin{bmatrix} 0 \\ 1 \end{bmatrix} = \begin{bmatrix} -1 \\ 2 \end{bmatrix}$.