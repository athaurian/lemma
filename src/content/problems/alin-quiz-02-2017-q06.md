---
id: "alin-quiz-02-2017-q06"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linier (Kelas A dan C)"
paper_slug: "alin-quiz-02-2017-kelas-ac"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas A_C.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas A_C.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term are printed on the page (Gasal 2017/2018, Selasa 12 Desember 2017)."
---

## Problem

3. [3] $A$ similar dengan $B$, maka determinan $A$ sama dengan determinan $B$.

## Hint

Similarity means $B = P^{-1}AP$ with $P$ invertible. Use the multiplicative property of the determinant.

## Solution

The statement is **Benar** (true). If $A$ and $B$ are similar, then $B = P^{-1}AP$ with $P$ invertible, and

$$\det(B) = \det(P^{-1}AP) = \det(P^{-1})\det(A)\det(P) = \frac{1}{\det(P)}\det(A)\det(P) = \det(A).$$

So similar matrices have equal determinants.

## Rubric Notes

Official answer (verbatim from the rubric): Benar.

Official derivation (verbatim, math in KaTeX):

$$\det(B) = \det(P^{-1}AP) = \det(P^{-1})\det(A)\det(P) = \frac{1}{\det(P)}\det(A)\det(P) = \det(A)$$

Point weight printed in the source: [3]. Re-checked with SymPy: for a random invertible $P$ and random $A$, $\det(P^{-1}AP) = \det(A)$.
