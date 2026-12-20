---
id: "alin-quiz-npc-pr-1-13092017-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 1 Aljabar Linier (20 September 2017)"
paper_slug: "alin-quiz-npc-pr-1-13092017"
question_number: 14
question_label: "B.9"
points: 3
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-1-13092017-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 1_13092017.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

9. [3] Jika A, B, C dan D merupakan matriks-matriks persegi dan keempatnya nonsingular, maka $(ABCD)^{-1} = D^{-1}C^{-1}B^{-1}A^{-1}$

## Hint

Multiply the claimed inverse by $ABCD$ and cancel adjacent factors from the inside out.

## Solution

Each factor is invertible, therefore the product is invertible too. Multiply:

$$(ABCD)(D^{-1}C^{-1}B^{-1}A^{-1}) = ABC(DD^{-1})C^{-1}B^{-1}A^{-1} = AB(CC^{-1})B^{-1}A^{-1} = A(BB^{-1})A^{-1} = AA^{-1} = I.$$

The same computation in the other order also gives $I$, which confirms that $D^{-1}C^{-1}B^{-1}A^{-1}$ is the inverse of $ABCD$. The inverse of a product reverses the order of the factors, hence the statement is **Benar** (true).