---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q182
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.1
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps31
question_number: 24
question_label: '24'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q182.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 163 / book p. 154)
has_diagram: false
---

## Problem

Identify the critical points and find the maximum value and minimum value on the given interval:
$$g(x) = x-2\sin x; \qquad I = [-2\pi,2\pi]$$

## Hint

Solve $g'(x) = 1-2\cos x = 0$, i.e. $\cos x = \tfrac{1}{2}$, collecting every solution in $[-2\pi,2\pi]$.

## Solution

$$g'(x) = 1-2\cos x = 0 \iff \cos x = \frac{1}{2} \iff x = \pm\frac{\pi}{3},\ \pm\frac{5\pi}{3} \text{ in } [-2\pi,2\pi].$$

Values:

$$
g\left(\tfrac{\pi}{3}\right) = \tfrac{\pi}{3}-\sqrt{3} \approx -0.685, \qquad
g\left(-\tfrac{\pi}{3}\right) = -\tfrac{\pi}{3}+\sqrt{3} \approx 0.685,
$$
$$
g\left(\tfrac{5\pi}{3}\right) = \tfrac{5\pi}{3}+\sqrt{3} \approx 6.968, \qquad
g\left(-\tfrac{5\pi}{3}\right) = -\tfrac{5\pi}{3}-\sqrt{3} \approx -6.968,
$$
$$
g(-2\pi) = -2\pi \approx -6.283, \qquad g(2\pi) = 2\pi \approx 6.283.
$$

$$\boxed{\text{Maximum } \tfrac{5\pi}{3}+\sqrt{3} \text{ at } x = \tfrac{5\pi}{3}; \quad \text{minimum } -\tfrac{5\pi}{3}-\sqrt{3} \text{ at } x = -\tfrac{5\pi}{3}}$$

Critical points: $x = \pm\tfrac{\pi}{3},\ \pm\tfrac{5\pi}{3}$.
