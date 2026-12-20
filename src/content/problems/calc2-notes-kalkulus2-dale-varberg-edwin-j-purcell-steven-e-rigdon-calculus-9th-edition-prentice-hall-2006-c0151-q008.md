---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q008
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 8
question_label: '8'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q008.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 155 / book p. 146)
has_diagram: false
---

## Problem

Find $dy$.

$$y = \left(x^{10} + \sqrt{\sin 2x}\right)^2$$

## Hint

Use the chain rule, and differentiate $\sqrt{\sin 2x}$ with the chain rule as well.

## Solution

Let $u = x^{10} + \sqrt{\sin 2x}$. Since

$$\frac{d}{dx}\sqrt{\sin 2x} = \frac{1}{2\sqrt{\sin 2x}}\cdot 2\cos 2x = \frac{\cos 2x}{\sqrt{\sin 2x}},$$

we get

$$\frac{du}{dx} = 10x^9 + \frac{\cos 2x}{\sqrt{\sin 2x}}.$$

Then $y = u^2$ gives

$$\frac{dy}{dx} = 2u\,\frac{du}{dx} = 2\left(x^{10} + \sqrt{\sin 2x}\right)\left(10x^9 + \frac{\cos 2x}{\sqrt{\sin 2x}}\right),$$

so

$$dy = 2\left(x^{10} + \sqrt{\sin 2x}\right)\left(10x^9 + \frac{\cos 2x}{\sqrt{\sin 2x}}\right)dx.$$
