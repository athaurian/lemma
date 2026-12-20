---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q075
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Concepts Test'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-concepts
question_number: 26
question_label: '26'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: true-false
choices:
- key: 'True'
  text: 'True'
- key: 'False'
  text: 'False'
correct_choice: 'False'
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 157 / book p. 148)
has_diagram: false
---

## Problem

If $f$ is differentiable and increasing and if $dx = \Delta x > 0$, then $\Delta y > dy$.

## Hint

Compare $\Delta y$ with $dy$ for a concave-down increasing function.

## Solution

Take $f(x) = \sqrt{x}$, which is differentiable and increasing, at $x = 1$ with $\Delta x = 1$. Then $\Delta y = \sqrt{2} - 1 \approx 0.414$, while $dy = f'(1)\,\Delta x = \frac{1}{2} \cdot 1 = 0.5$. So $\Delta y < dy$ here. For a linear $f$ we get $\Delta y = dy$ exactly, so the strict inequality fails there too. Being increasing is not enough, since $\Delta y > dy$ holds only when $f$ is concave up. The assertion is false.

$$\boxed{\text{False}}$$
