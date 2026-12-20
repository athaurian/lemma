---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q009
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 9
question_label: '9'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q009.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 155 / book p. 146)
has_diagram: false
---

## Problem

If $s = \sqrt{(t^2 - \cot t + 2)^3}$, find $ds$.

## Hint

Rewrite the root as the power $\frac{3}{2}$ and use the chain rule, remembering that $\frac{d}{dt}(-\cot t) = \csc^2 t$.

## Solution

Write

$$s = (t^2 - \cot t + 2)^{3/2}.$$

Let $u = t^2 - \cot t + 2$, so $\frac{du}{dt} = 2t + \csc^2 t$. Then

$$\frac{ds}{dt} = \frac{3}{2}u^{1/2}(2t + \csc^2 t) = \frac{3}{2}(t^2 - \cot t + 2)^{1/2}(2t + \csc^2 t),$$

so

$$ds = \frac{3}{2}\sqrt{t^2 - \cot t + 2}\,(2t + \csc^2 t)\,dt.$$
