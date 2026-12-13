---
id: "dm1-postclass-quiz-05-q02"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 05 – Soal A (Discrete Mathematics 1)"
paper_slug: "dm1-postclass-quiz-05-a"
question_number: 2
question_label: "2"
points: 20
language: "id"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "md_01/quizzes/md1_26_27_1_postclass_quiz_05_contoh_solusi.pdf (p. 1)"
rubric_files:
  - "md_01/quizzes/md1_26_27_1_postclass_quiz_05_contoh_solusi.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term inferred from the printed date (30 Oktober 2026) and the archive filename."
  - "Official solution step 3 has a mismatched bracket, flagged in the Rubric Notes."
---

## Problem

2. [20 poin] Dengan menggunakan hukum-hukum himpunan (set identities), buktikan bahwa:

$$(A-B)\cup(B-A) = (A\cup B)-(A\cap B)$$

Sebutkan hukum yang dipakai di setiap langkah.

## Hint

Rewrite each difference as an intersection with a complement, then apply distributivity, complement, and De Morgan's laws until the right-hand side appears.

## Solution

Let $U$ be the universal set, and let complements be taken in $U$. Each step below is the official step with the law that justifies it.

$$
\begin{gathered}
(A-B)\cup(B-A) = (A\cap B^{C})\cup(B\cap A^{C}) \quad \text{(definition of set difference)} \\
= [(A\cap B^{C})\cup B]\cap[(A\cap B^{C})\cup A^{C}] \quad \text{(distributive law)} \\
= [(A\cup B)\cap(B^{C}\cup B)]\cap[(A\cup A^{C})\cap(B^{C}\cup A^{C})] \quad \text{(distributive law)} \\
= [(A\cup B)\cap U]\cap[U\cap(B^{C}\cup A^{C})] \quad \text{(complement law)} \\
= (A\cup B)\cap(A^{C}\cup B^{C}) \quad \text{(identity, commutative)} \\
= (A\cup B)\cap(A\cap B)^{C} = (A\cup B)-(A\cap B) \quad \text{(De Morgan, set difference)}
\end{gathered}
$$

## Rubric Notes

Point weight printed in the source: 20 points. No per-step partial-credit scheme is printed.

Official solution, law labels in order (verbatim): Definisi selisih, Distributif, Distributif, Complement, Identitas dan komutatif, De Morgan dan selisih. The official final line reads $= (A\cup B)\cap(A\cap B)^{C} = (A\cup B)-(A\cap B)$ (De Morgan, selisih).

[Verification Note: official step 3 prints $[(A\cup A^{C}] \cap (B^{C}\cup A^{C})]$ with a mismatched bracket. The intended grouping is $[(A\cup A^{C}) \cap (B^{C}\cup A^{C})]$. The identity is correct and was verified exhaustively with Python over all pairs of subsets of a 6-element universe.]
