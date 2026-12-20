---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q186
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.1
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps31
question_number: 28
question_label: '28'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q186.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 163 / book p. 154)
has_diagram: false
---

## Problem

Identify the critical points and find the extreme values on the interval $[-1,5]$ for each function:

(a) $f(x) = \cos x + x\sin x + 2$ (b) $g(x) = |f(x)|$

## Hint

For (a) $f'(x) = x\cos x$; for (b) also locate the zeros of $f$ on $[-1,5]$.

## Solution

**(a)** 
$$f'(x) = -\sin x + \sin x + x\cos x = x\cos x,$$
so the critical points in $[-1,5]$ are $x = 0$, $x = \tfrac{\pi}{2}$ and $x = \tfrac{3\pi}{2}$ (the points $x = -\tfrac{\pi}{2}$ and $x = \tfrac{5\pi}{2}$ lie outside). Values (approximately):

$$
f(-1) \approx 3.3818, \quad f(0) = 3, \quad f\left(\tfrac{\pi}{2}\right) = \tfrac{\pi}{2}+2 \approx 3.5708,
$$
$$
f\left(\tfrac{3\pi}{2}\right) = 2-\tfrac{3\pi}{2} \approx -2.7124, \quad f(5) \approx -2.5110.
$$

Maximum $\tfrac{\pi}{2}+2 \approx 3.5708$ at $x = \tfrac{\pi}{2}$; minimum $2-\tfrac{3\pi}{2} \approx -2.7124$ at $x = \tfrac{3\pi}{2}$.

**(b)** The zeros of $f$ on $[-1,5]$ plus its critical points are the critical points of $g = |f|$. There is one zero, at $x \approx 3.45$. Then $g \ge 0$ with $g(3.45) = 0$, and the largest of $|f|$ at the critical points is $|f(\pi/2)| \approx 3.5708$.

$$\boxed{\text{(a) max } \tfrac{\pi}{2}+2 \approx 3.5708,\ \min 2-\tfrac{3\pi}{2} \approx -2.7124;\ \text{(b) max } \approx 3.5708,\ \min 0 \text{ at } x \approx 3.45}$$
