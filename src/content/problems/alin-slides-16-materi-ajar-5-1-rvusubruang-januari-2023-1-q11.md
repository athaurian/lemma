---
id: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum dan Subruang (Materi Ajar 5_1, Januari 2023)"
paper_slug: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1"
question_number: 11
question_label: "Latihan 1 no. 1"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/16_Materi Ajar 5_1 RVUSubruang Januari 2023 (1).pdf (p. 51)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the Ruang Vektor Umum deck. The slide prints the short answer 'Jawaban 1. Bukan' but no worked solution."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diberikan $Z$: himpunan semua bilangan bulat. Apakah $(Z, +, \cdot)$ merupakan ruang vektor?

## Hint

Look for a real scalar whose product with an integer is no longer an integer.

## Solution

No, $(Z, +, \cdot)$ is not a vector space over $R$. It fails axiom 6 (closure under scalar multiplication): $1 \in Z$, but with the real scalar $\frac{1}{2}$,

$$\frac{1}{2} \cdot 1 = \frac{1}{2} \notin Z.$$

Addition and integer multiplication keep integers inside $Z$, and most axioms do hold, but one failed axiom is enough. The slide prints the same answer: "Jawaban 1. Bukan".
