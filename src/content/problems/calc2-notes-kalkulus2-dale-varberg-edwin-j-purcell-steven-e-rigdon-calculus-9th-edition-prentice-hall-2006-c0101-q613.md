---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q613
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 13
question_label: '13'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q613.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 138 / book p. 129)"
has_diagram: false
---

## Problem

In Problems 9-16, find $f''(2)$.

$f(\theta) = (\cos \theta\pi)^{-2}$

## Hint

Read the argument of the cosine as the product $\pi\theta$, then apply the chain rule twice.

## Solution

Write $f(\theta) = (\cos(\pi\theta))^{-2}$. Then

$$f'(\theta) = -2(\cos(\pi\theta))^{-3} \cdot (-\pi\sin(\pi\theta)) = 2\pi\sin(\pi\theta)(\cos(\pi\theta))^{-3}$$

Differentiate the product:

$$f''(\theta) = 2\pi\left[\pi\cos(\pi\theta)(\cos(\pi\theta))^{-3} + \sin(\pi\theta) \cdot (-3)(\cos(\pi\theta))^{-4} \cdot (-\pi\sin(\pi\theta))\right]$$

$$f''(\theta) = 2\pi^2\left[\dfrac{1}{\cos^2(\pi\theta)} + \dfrac{3\sin^2(\pi\theta)}{\cos^4(\pi\theta)}\right] = \dfrac{2\pi^2(1 + 2\sin^2(\pi\theta))}{\cos^4(\pi\theta)}$$

At $\theta = 2$: $\sin(2\pi) = 0$ and $\cos(2\pi) = 1$, so

$$f''(2) = 2\pi^2$$
