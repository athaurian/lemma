---
id: dm1-postclass-quiz-05-q03
course: dm1
academic_year: 2026/2027
term: Odd
assessment_type: quiz
assessment_title: Post-Class Quiz 05 – Soal A (Discrete Mathematics 1)
paper_slug: dm1-postclass-quiz-05-a
question_number: 3
question_label: '3'
points: 30
language: id
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- md_01/quizzes/md1_26_27_1_postclass_quiz_05_contoh_solusi.pdf (p. 2)
rubric_files:
- md_01/quizzes/md1_26_27_1_postclass_quiz_05_contoh_solusi.pdf (p. 2)
has_diagram: false
has_illegible: false
audit_notes:
- 'Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive.'
- Academic year and term inferred from the printed date (30 Oktober 2026) and the archive filename.
duplicate_of: dm1-postclass-quiz-05-q07
also_appeared_in:
- dm1-postclass-quiz-05-q07
---

## Problem

3. [30 poin] Diberikan fungsi $f(x)$ yang memetakan $\mathbb{R}^+ \to \mathbb{R}^+$

$$f(x) = \sqrt{3x+4}$$

Apakah fungsi $f(x)$ injektif, surjektif, dan bijektif? Jelaskan jawaban Anda.

## Hint

For injectivity, equate $f(x_1) = f(x_2)$ and square both sides. For surjectivity, solve $y = \sqrt{3x+4}$ for $x$ and look for a $y \in \mathbb{R}^+$ whose preimage falls outside $\mathbb{R}^+$.

## Solution

**Injectivity.** Assume $x_1, x_2 \in \mathbb{R}^+$ and $f(x_1) = f(x_2)$, that is $\sqrt{3x_1+4} = \sqrt{3x_2+4}$. Squaring both sides produces $3x_1+4 = 3x_2+4$, which reduces to $3x_1 = 3x_2$ and then $x_1 = x_2$. The function is injective.

**Surjectivity.** For $y \in \mathbb{R}^+$ set $y = \sqrt{3x+4}$. Then $y^2 = 3x+4$ and $x = (y^2-4)/3$. Take $y = 1$: $x = (1^2-4)/3 = (1-4)/3 = -1$, which is not in $\mathbb{R}^+$. This $y$ has no preimage in the domain. The function is not surjective (its range is $[2,\infty)$, not all of $\mathbb{R}^+$).

**Bijectivity.** $f$ is injective but not surjective, which means $f$ is not bijective.

## Rubric Notes

Point weight printed in the source: 30 points. No per-step partial-credit scheme is printed.

Official answer lines (verbatim from the solution PDF):
- "Iya, terbukti $f$ injektif"
- "Counterexample $y = 1$", with $x = (1^2-4)/3 = (1-4)/3 = -1$
- "$f$ tidak surjektif. Karena ada $y \in \mathbb{R}^+$ (kodomain) yang tidak punya prapeta di $\mathbb{R}^+$"
- "Karena $f$ hanya injektif tapi tidak surjektif, maka $f$ terbukti tidak bijektif."

The SymPy cross-check solves $y = \sqrt{3x+4}$ as $x = (y^2-4)/3$. Substituting $y = 1$ returns $x = -1 \notin \mathbb{R}^+$. The official conclusion is correct.
