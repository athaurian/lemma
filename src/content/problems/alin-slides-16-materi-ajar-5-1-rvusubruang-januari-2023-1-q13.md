---
id: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum dan Subruang (Materi Ajar 5_1, Januari 2023)"
paper_slug: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1"
question_number: 13
question_label: "Latihan 1 no. 3"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/16_Materi Ajar 5_1 RVUSubruang Januari 2023 (1).pdf (p. 51)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the Ruang Vektor Umum deck. The slide prints the short answer 'Jawaban 3. Bukan' but no worked solution."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diberikan $D^{2\times2}$ himpunan semua matriks diagonal berukuran $2\times2$. Didefinisikan jumlahan pada himpunan tersebut seperti jumlahan yang kita kenal. Didefinisikan perkalian skalar $*$ sebagai berikut:

$$k*A = 0$$

untuk sembarang skalar $k$ dan matriks $A \in D^{2\times2}$, $O$ adalah matriks nol. Apakah $(D^{2\times2}, +, *)$ merupakan ruang vektor?

## Hint

Test axiom 10, $1A = A$, with a nonzero diagonal matrix.

## Solution

No, $(D^{2\times2}, +, *)$ is not a vector space. The exotic multiplication sends every matrix to the zero matrix, so axiom 10 fails: for $A = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix} \in D^{2\times2}$,

$$1*A = O = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} \neq A.$$

The other axioms survive: addition is the usual one on $D^{2\times2}$, which is already a vector space, $k*A = O$ stays in $D^{2\times2}$, and

$$k*(A + B) = O = O + O = k*A + k*B, \quad (k + l)*A = O = O + O = k*A + l*A, \quad k*(l*A) = O = (kl)*A.$$

Only axiom 10 fails, and one failed axiom is enough. The slide prints the same answer: "Jawaban 3. Bukan".
