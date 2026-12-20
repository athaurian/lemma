---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q614
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 14
question_label: '14'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q614.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 138 / book p. 129)"
has_diagram: false
---

## Problem

In Problems 9-16, find $f''(2)$.

$f(t) = t\sin(\pi/t)$

## Hint

Apply the product rule and then the chain rule, with the inner function $\pi/t$.

## Solution

$$f'(t) = \sin(\pi/t) + t\cos(\pi/t) \cdot \left(-\dfrac{\pi}{t^2}\right) = \sin(\pi/t) - \dfrac{\pi}{t}\cos(\pi/t)$$

Differentiate each term, using the chain rule on both:

$$f''(t) = \cos(\pi/t)\left(-\dfrac{\pi}{t^2}\right) - \left[\left(-\dfrac{\pi}{t^2}\right)\cos(\pi/t) + \dfrac{\pi}{t}\sin(\pi/t)\left(-\dfrac{\pi}{t^2}\right)\right]$$

The two cosine terms cancel:

$$f''(t) = -\dfrac{\pi^2}{t^3}\sin(\pi/t)$$

At $t = 2$: $\sin(\pi/2) = 1$, so

$$f''(2) = -\dfrac{\pi^2}{8}$$
