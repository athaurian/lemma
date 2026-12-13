---
id: "dm1-preclass-quiz-08-q04"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 8 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-08"
question_number: 4
question_label: "4"
points: 15
language: "id"
topics:
  - "sets"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$(A - B) \\cup C$"
  - key: "b"
    text: "$(A \\cup C) - B$"
  - key: "c"
    text: "$(A \\cup C) - (A \\cap B)$"
  - key: "d"
    text: "$(A - B) \\cup (C - B)$"
  - key: "e"
    text: "$(A \\cup C) \\cap \\overline{B}$"
correct_choice:
  - "b"
  - "d"
  - "e"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_8.md (Question 4)"
rubric_files:
  - "md_01/quizzes/preclass_quiz_8.md (Question 4 answer key)"
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, all answers marked correct (grade 100.00/100.00)."
  - "Multi-select question with penalty for wrong picks. choices keeps the original labels a to e and correct_choice lists the three officially correct options."
  - "Academic year and term inferred from the printed quiz window (23 to 26 October 2026), the source does not print them."
  - "The source Venn image (images/preclass_quiz_8/venn_variasi3.png) was redrawn as TikZ and checked region by region against the raster."
---

## Problem

Manakah operasi himpunan yang sesuai dengan bagian yang diarsir dari diagram Venn berikut?

Pilih semua jawaban yang benar (boleh lebih dari satu). Terdapat pengurangan poin untuk jawaban salah yang dipilih.

![Venn diagram of three overlapping sets A, B and C with one region shaded](/diagrams/dm1-preclass-quiz-08-q04-fig1.svg)

a. $(A - B) \cup C$

b. $(A \cup C) - B$

c. $(A \cup C) - (A \cap B)$

d. $(A - B) \cup (C - B)$

e. $(A \cup C) \cap \overline{B}$

## Hint

Describe the shaded region in words first, then test each option on a point that is in $C$ and in $B$ but not in $A$, and on a point that is in $A$ but in neither $B$ nor $C$. Rewrite each expression with distributivity and De Morgan's laws before comparing.

## Solution

From the diagram, the shaded region contains exactly the points that lie in $A$ or $C$ and outside $B$, that is $(A \cup C) - B = (A \cup C) \cap \overline{B}$.

- **a.** $(A-B) \cup C$ includes the part of $C$ inside $B$, which is unshaded. It is wrong.
- **b.** $(A \cup C) - B$ matches the shaded region exactly. It is correct.
- **c.** $(A \cup C) - (A \cap B)$ keeps a point in $C \cap B$ that lies outside $A$, since such a point is not in $A \cap B$, but that point is unshaded. It is wrong.
- **d.** $(A-B) \cup (C-B) = (A \cup C) - B$ by distributivity. It is correct.
- **e.** $(A \cup C) \cap \overline{B} = (A \cup C) - B$ by definition of set difference. It is correct.

The three correct options b, d and e are pairwise equivalent, and options a and c each include points outside the shaded region.

## Rubric Notes

Point weight printed in the source: 15.00 out of 15.00 (Question 4, state Correct). The source adds that wrong selections subtract points.

Official correct answer (verbatim, math in KaTeX): $(A \cup C) - B$, $(A - B) \cup (C - B)$, $(A \cup C) \cap \overline{B}$.

The equivalence of options b, d and e, and the inequivalence of a and c, were checked over all triples of subsets of a small universe in Python. The TikZ redraw was compared with the source raster region by region and matches (A and C shaded, B not shaded).
