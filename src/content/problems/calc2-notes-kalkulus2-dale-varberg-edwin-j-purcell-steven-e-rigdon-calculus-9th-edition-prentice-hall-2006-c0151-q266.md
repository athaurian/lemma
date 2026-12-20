---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q266
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 15
question_label: '15'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q266.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Find the critical points and use the test of your choice to decide which critical points give a local maximum value and which give a local minimum value. What are these local maximum and minimum values?

$$g(t) = \pi - (t - 2)^{2/3}$$

## Hint

$g'(t) = -\tfrac{2}{3}(t - 2)^{-1/3}$ never vanishes but fails to exist at $t = 2$.

## Solution

$$g'(t) = -\frac{2}{3}(t - 2)^{-1/3}.$$

$g'$ is never zero; it is undefined at $t = 2$, where $g$ itself is defined, so $t = 2$ is a critical point.

For $t < 2$: $(t - 2)^{-1/3} < 0$, so $g'(t) > 0$. For $t > 2$: $g'(t) < 0$. The derivative changes from positive to negative, so $t = 2$ gives a local maximum, with value $g(2) = \pi$.

(There is no local minimum: $g$ decreases without bound as $t \to \pm\infty$.)
