---
id: "dm1-preclass-quiz-08-q05"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 8 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-08"
question_number: 5
question_label: "5"
points: 10
language: "id"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_8.md (Question 5)"
rubric_files:
  - "md_01/quizzes/preclass_quiz_8.md (Question 5 answer key)"
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, all answers marked correct (grade 100.00/100.00)."
  - "Moodle multianswer with four sub-questions, each a multi-select over the same five properties. The export's trailing Choices block repeats only the first sub-question's options."
  - "Academic year and term inferred from the printed quiz window (23 to 26 October 2026), the source does not print them."
---

## Problem

Untuk setiap relasi berikut, tentukan semua sifat yang dimilikinya.

Pilihan sifat: f bukan fungsi, f adalah fungsi, f adalah injective, f adalah surjective, f adalah bijective.

a. $f : \mathbb{Z}^+ \to \mathbb{Z}^+$, $f(x) = x-1$

b. $f : \mathbb{N} \to \mathbb{N}$, $f(x) = x^2$

c. $f : \mathbb{Z} \to \mathbb{Z}$, $f(x) = x + 3$

d. $f : \mathbb{Z} \to \mathbb{N}$, $f(x) = |x|$

## Hint

Check the codomain first for each part. A formula can define a function into one set but fail to stay inside a smaller codomain. For injectivity test $f(x) = f(y) \Rightarrow x = y$, and for surjectivity solve $f(x) = y$ for an arbitrary $y$ in the codomain.

## Solution

**a.** With $\mathbb{Z}^+ = \{1,2,3,\dots\}$, $f(1) = 0 \notin \mathbb{Z}^+$, so this is not a function from $\mathbb{Z}^+$ to $\mathbb{Z}^+$ (it is a function into $\mathbb{Z}$).

**b.** This is a function. It is injective because $x^2 = y^2$ with $x, y \ge 0$ forces $x = y$. It is not surjective because $2$ has no preimage in $\mathbb{N}$ ($x^2 = 2$ has no natural solution), which also rules out bijectivity.

**c.** This is a function. It is injective ($x+3 = y+3$ implies $x = y$) and surjective ($f(y-3) = y$ for every $y \in \mathbb{Z}$), which makes it bijective.

**d.** This is a function into $\mathbb{N}$. It is not injective because $|-1| = |1|$. It is surjective because $f(n) = n$ for every $n \in \mathbb{N}$, and it is not bijective.

## Rubric Notes

Point weight printed in the source: 10.00 out of 10.00 (Question 5, state Correct), with each sub-question marked 1.00 out of 1.00.

Official answer key per part (verbatim):
- a. f bukan fungsi
- b. f adalah fungsi, f adalah injective
- c. f adalah fungsi, f adalah injective, f adalah surjective, f adalah bijective
- d. f adalah fungsi, f adalah surjective

The properties were re-checked with Python over finite samples of the domains, and the injectivity and surjectivity claims also follow from the algebraic arguments above.
