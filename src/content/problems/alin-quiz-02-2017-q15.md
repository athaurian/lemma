---
id: "alin-quiz-02-2017-q15"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linier (Kelas B)"
paper_slug: "alin-quiz-02-2017-kelas-b"
question_number: 6
question_label: "II.3"
points: 3
language: "id"
topics:
  - "determinants"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas B.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas B.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term are printed on the page (Gasal 2017/2018, Selasa 12 Desember 2017)."
---

## Problem

3. [3] $A$ similar dengan $B$. Jika A tidak mempunyai inverse, B juga tidak mempunyai inverse.

## Hint

A square matrix is invertible exactly when its determinant is nonzero. Similar matrices share the same determinant.

## Solution

The statement is **Benar** (true). If $A$ has no inverse, then $\det(A) = 0$. Similarity gives $B = P^{-1}AP$ with $P$ invertible, hence

$$\det(B) = \det(P^{-1})\det(A)\det(P) = \frac{1}{\det(P)}\det(A)\det(P) = \det(A) = 0.$$

So $\det(B) = 0$ and $B$ is not invertible either.

## Rubric Notes

Official answer (verbatim from the rubric): Benar.

Official derivation (verbatim, math in KaTeX):

- Karena matriks A tidak memiliki inverse, $\det(A) = 0$.
- Matriks A dan B similar, maka terdapat matriks P sedemikian hingga $B = P^{-1}AP$.
- $\det(B) = \det(P^{-1}AP) = \det(P^{-1})\det(A)\det(P) = \frac{1}{\det(P)}\det(A)\det(P) = \det(A)$.
- $\det(B) = 0$, maka B merupakan matriks yang tidak memiliki inverse.

Point weight printed in the source: [3]. Re-checked with SymPy: for random invertible $P$ and a random singular $A$, $\det(P^{-1}AP) = 0$.
