---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q005
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 5
question_label: '5'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q005.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 155 / book p. 146)
has_diagram: false
---

## Problem

Find $dy$.

$$y = (\sin x + \cos x)^3$$

## Hint

Use the chain rule with the inner derivative $\cos x - \sin x$.

## Solution

Let $u = \sin x + \cos x$, so $\frac{du}{dx} = \cos x - \sin x$ and $y = u^3$. Then

$$\frac{dy}{dx} = 3u^2(\cos x - \sin x) = 3(\sin x + \cos x)^2(\cos x - \sin x),$$

so

$$dy = 3(\sin x + \cos x)^2(\cos x - \sin x)\,dx.$$
