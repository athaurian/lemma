---
id: "dm1-postclass-quiz-05-q06"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 05 – Soal B (Discrete Mathematics 1)"
paper_slug: "dm1-postclass-quiz-05-b"
question_number: 2
question_label: "2"
points: 20
language: "id"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/md1_26_27_1_postclass_quiz_05_contoh_solusi.pdf (p. 4)"
rubric_files:
  - "md_01/quizzes/md1_26_27_1_postclass_quiz_05_contoh_solusi.pdf (p. 4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term inferred from the printed date (30 Oktober 2026) and the archive filename."
---

## Problem

2. [20 poin] Dengan menggunakan hukum-hukum himpunan (set identities), buktikan bahwa:

$$[(A \cap B^{C}) \cup (A^{C} \cap B)]^{C} = (A \cap B) \cup (A^{C} \cap B^{C})$$

Sebutkan hukum yang dipakai di setiap langkah.

## Hint

Apply De Morgan's law to the complement of the union, use double complement, then distribute and simplify the intersections with $A\cap A^{C}$ and $B\cap B^{C}$.

## Solution

Let $U$ be the universal set, and let complements be taken in $U$. Each step is the official step with the law that justifies it.

$$
\begin{gathered}
[(A\cap B^{C})\cup(A^{C}\cap B)]^{C} = (A\cap B^{C})^{C}\cap(A^{C}\cap B)^{C} \quad \text{(De Morgan)} \\
= (A^{C}\cup B)\cap(A\cup B^{C}) \quad \text{(De Morgan, double complement)} \\
= [(A^{C}\cup B)\cap A]\cup[(A^{C}\cup B)\cap B^{C}] \quad \text{(distributive law)} \\
= [(A^{C}\cap A)\cup(B\cap A)]\cup[(A^{C}\cap B^{C})\cup(B\cap B^{C})] \quad \text{(distributive law)} \\
= [\emptyset\cup(B\cap A)]\cup[(A^{C}\cap B^{C})\cup\emptyset] \quad \text{(complement law)} \\
= (A\cap B)\cup(A^{C}\cap B^{C}) \quad \text{(identity, commutative)}
\end{gathered}
$$

## Rubric Notes

Point weight printed in the source: 20 points. No per-step partial-credit scheme is printed.

Official solution, law labels in order (verbatim): De Morgan, De Morgan dan double complement, Distributif, Distributif, Complement, Identitas dan komutatif.

The identity was verified exhaustively with Python over all pairs of subsets of a 6-element universe and is valid.
