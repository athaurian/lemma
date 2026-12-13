---
id: dm1-postclass-quiz-05-q07
course: dm1
academic_year: 2026/2027
term: Odd
assessment_type: quiz
assessment_title: Post-Class Quiz 05 – Soal B (Discrete Mathematics 1)
paper_slug: dm1-postclass-quiz-05-b
question_number: 3
question_label: '3'
points: 30
language: id
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: rubric-verified
rubric_typo_suspected: true
source_files:
- md_01/quizzes/md1_26_27_1_postclass_quiz_05_contoh_solusi.pdf (p. 5)
rubric_files:
- md_01/quizzes/md1_26_27_1_postclass_quiz_05_contoh_solusi.pdf (p. 5)
has_diagram: false
has_illegible: false
audit_notes:
- 'Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive.'
- Academic year and term inferred from the printed date (30 Oktober 2026) and the archive filename.
- Official solution ends with a truncated '= -' instead of the final value -1.
duplicate_of: null
also_appeared_in:
- dm1-postclass-quiz-05-q03
---

## Problem

3. [30 poin] Diberikan fungsi $f(x)$ yang memetakan $\mathbb{R}^+ \to \mathbb{R}^+$

$$f(x) = \sqrt{5x+9}$$

Apakah fungsi $f(x)$ injektif, surjektif, dan bijektif? Jelaskan jawaban Anda.

## Hint

For injectivity, equate $f(x_1) = f(x_2)$ and square both sides. For surjectivity, solve $y = \sqrt{5x+9}$ for $x$ and look for a $y \in \mathbb{R}^+$ whose preimage falls outside $\mathbb{R}^+$.

## Solution

**Injectivity.** Assume $x_1, x_2 \in \mathbb{R}^+$ and $f(x_1) = f(x_2)$, that is $\sqrt{5x_1+9} = \sqrt{5x_2+9}$. Squaring both sides produces $5x_1+9 = 5x_2+9$, which reduces to $5x_1 = 5x_2$ and then $x_1 = x_2$. The function is injective.

**Surjectivity.** For $y \in \mathbb{R}^+$ set $y = \sqrt{5x+9}$. Then $y^2 = 5x+9$ and $x = (y^2-9)/5$. Take $y = 2$. Then $x = (2^2-9)/5 = (4-9)/5 = -1$, which is not in $\mathbb{R}^+$. This $y$ has no preimage in the domain. The function is not surjective (its range is $[3,\infty)$, not all of $\mathbb{R}^+$).

**Bijectivity.** $f$ is injective but not surjective, which means $f$ is not bijective.

## Rubric Notes

Point weight printed in the source: 30 points. No per-step partial-credit scheme is printed.

Official answer lines (verbatim from the solution PDF):
- "Terbukti $f$ injektif."
- "Counterexample $y = 2$", with $x = (2^2-9)/5 = (4-9)/5 = -1$
- "$f$ tidak surjektif. Karena ada $y \in \mathbb{R}^+$ (kodomain) yang tidak punya prapeta di $\mathbb{R}^+$"
- "Karena $f$ hanya injektif tapi tidak surjektif, maka $f$ terbukti tidak bijektif."

[Verification Note: the official printed computation ends at "$= -$" with the final digit missing. The correct value is $x = -1$, which lies outside $\mathbb{R}^+$.]
