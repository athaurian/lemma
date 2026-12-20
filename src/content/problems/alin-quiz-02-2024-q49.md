---
id: "alin-quiz-02-2024-q49"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 49
question_label: "49"
points: 1
language: "id"
topics:
  - "determinants"
difficulty: 3
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\det(AB) = \det(BA)$'
  - key: 'b'
    text: '$\det((A+B)^2) = \det(A^2 + 2AB + B^2)$'
  - key: 'c'
    text: 'Tidak ada jawaban BENAR'
  - key: 'd'
    text: '$\det((AB)^T) = \det(AB)$'
  - key: 'e'
    text: '$\det((A^{-1}B)(B^{-1}A)) = \det(AB)$'
correct_choice: "e"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 2 (4 Oktober 2024): Attempt review.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 2 2024 Bahas.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout: the printed key is kept out of the statement and recorded in Rubric Notes."
  - "Option b is also false in general: det((A+B)^2) and det(A^2 + 2AB + B^2) differ when AB is not BA (counterexample checked with SymPy). The official key selects e, which is definitely wrong since (A^{-1}B)(B^{-1}A) = I."
---
## Problem

Diberikan matriks $A$ dan $B$ yang berukuran $n \times n$. Berikut ini yang SALAH adalah...

a. $\det(AB) = \det(BA)$

b. $\det((A+B)^2) = \det(A^2 + 2AB + B^2)$

c. Tidak ada jawaban BENAR

d. $\det((AB)^T) = \det(AB)$

e. $\det((A^{-1}B)(B^{-1}A)) = \det(AB)$

## Hint

Simplify the product inside e before taking determinants.

## Solution

In e,
$$(A^{-1}B)(B^{-1}A) = A^{-1}(BB^{-1})A = A^{-1}A = I,$$
so the left side is $\det(I) = 1$, which need not equal $\det(AB)$ (for example $A = B = 2I$ gives $\det(AB) = 4^n$). The statements a and d are true since $\det(AB) = \det(A)\det(B) = \det(BA)$ and $\det(M^T) = \det(M)$. Hence e is the false statement.

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is: $\det((A^{-1}B)(B^{-1}A)) = \det(AB)$.

Re-checked with SymPy: $(A^{-1}B)(B^{-1}A) = I$ so its determinant is $1$, while $\det(AB) = 2$ in a sample case.
