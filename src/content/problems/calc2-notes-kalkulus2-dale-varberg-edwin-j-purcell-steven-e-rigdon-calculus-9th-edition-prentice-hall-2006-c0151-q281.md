---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q281
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 30
question_label: '30'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q281.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Find, if possible, the (global) maximum and minimum values of the given function on the indicated interval.

$$h(t) = \sin t^2 \text{ on } [0, \pi]$$

## Hint

Critical points come from $h'(t) = 2t\cos t^2 = 0$, i.e. $t^2 = \frac{\pi}{2} + k\pi$; check which lie in $[0, \pi]$ and compare with the endpoints.

## Solution

$$h'(t) = 2t\cos t^2.$$

On $(0, \pi)$ this vanishes when $\cos t^2 = 0$, i.e. $t^2 = \tfrac{\pi}{2} + k\pi$. Since $t \le \pi$ means $t^2 \le \pi^2 \approx 9.87$, the relevant critical points are

$$t_1 = \sqrt{\tfrac{\pi}{2}} \approx 1.253, \quad t_2 = \sqrt{\tfrac{3\pi}{2}} \approx 2.171, \quad t_3 = \sqrt{\tfrac{5\pi}{2}} \approx 2.802.$$

Values:

$$h(t_1) = \sin\tfrac{\pi}{2} = 1, \quad h(t_2) = \sin\tfrac{3\pi}{2} = -1, \quad h(t_3) = \sin\tfrac{5\pi}{2} = 1.$$

Endpoints: $h(0) = 0$ and $h(\pi) = \sin \pi^2 \approx -0.43$.

Since $-1 \le \sin t^2 \le 1$ always, the global maximum is

$$\boxed{1 \text{ at } t = \sqrt{\frac{\pi}{2}} \text{ and } t = \sqrt{\frac{5\pi}{2}}}$$

and the global minimum is

$$\boxed{-1 \text{ at } t = \sqrt{\frac{3\pi}{2}}}.$$
