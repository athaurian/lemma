---
id: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q20"
course: "alin"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Review Topik Bahasan Aljabar Linear (11 Desember 2018)"
paper_slug: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018"
question_number: 20
question_label: "20"
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Soal Pemicu Review Alin 11 Des 2018.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No year or term line is printed; 2018/2019 and Odd are inferred from the printed date 11 Desember 2018."
---

## Problem

$A$ dan $B$ dua matriks yang similar, dan $A$ mempunyai inverse.

a. Tunjukkan $A^{-1}$ similar dengan $B^{-1}$.
b. Tunjukkan det($A$) = det($B$).
c. Tunjukkan bahwa persamaan karakteristik $A$ dan $B$ sama.
d. $A$ dapat didiagonalkan, bagaimana dengan $B$?

## Hint

Similarity means $B = P^{-1}AP$ for some invertible $P$. Use that conjugation is multiplicative and that determinants multiply.

## Solution

Because $A$ and $B$ are similar, there is an invertible matrix $P$ with

$$B = P^{-1}AP.$$

**a.** Since $A$ is invertible, $\det B = \det A \neq 0$, so $B$ is invertible too. Then

$$B^{-1} = (P^{-1}AP)^{-1} = P^{-1}A^{-1}P,$$

which is exactly the statement that $B^{-1}$ is similar to $A^{-1}$ (the same $P$ conjugates them).

**b.** Using $\det(XY) = \det X \det Y$ and $\det(P^{-1}) = 1/\det P$:

$$\det B = \det(P^{-1}AP) = \det(P^{-1})\det A \det P = \det A.$$

**c.** The characteristic polynomial of $B$:

$$\det(B - \lambda I) = \det(P^{-1}AP - \lambda P^{-1}P) = \det\left(P^{-1}(A - \lambda I)P\right) = \det(P^{-1})\det(A - \lambda I)\det P = \det(A - \lambda I).$$

So $p_B(\lambda) = p_A(\lambda)$, and the two matrices have the same characteristic equation. In particular they have the same eigenvalues with the same algebraic multiplicities.

**d.** $B$ is also diagonalizable. If $A$ is diagonalizable, $A = QDQ^{-1}$ with $D$ diagonal and $Q$ invertible. Then

$$B = P^{-1}AP = P^{-1}(QDQ^{-1})P = (P^{-1}Q)\,D\,(Q^{-1}P) = (P^{-1}Q)\,D\,(P^{-1}Q)^{-1},$$

and $P^{-1}Q$ is invertible, so $B$ is diagonalizable with the same diagonal matrix $D$ (and hence the same eigenvalues, as in part c).