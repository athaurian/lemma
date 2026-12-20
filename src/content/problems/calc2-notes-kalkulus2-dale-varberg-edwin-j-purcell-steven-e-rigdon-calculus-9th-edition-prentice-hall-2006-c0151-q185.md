---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q185
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.1
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps31
question_number: 27
question_label: '27'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q185.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 163 / book p. 154)
has_diagram: false
---

## Problem

Identify the critical points and find the extreme values on the interval $[-1,5]$ for each function:

(a) $f(x) = x^3-6x^2+x+2$ (b) $g(x) = |f(x)|$

## Hint

For (a) solve $f'(x) = 3x^2-12x+1 = 0$; for (b) add the zeros of $f$ to the list of critical points. The numbers are not exact, so work numerically.

## Solution

**(a)** $f'(x) = 3x^2-12x+1 = 0$ gives

$$x = 2 \pm \frac{\sqrt{33}}{3} \approx 0.0851 \text{ or } 3.9149.$$

Evaluating (approximately):

$$
f(-1) = -6, \quad f(0.0851) \approx 2.0423, \quad f(3.9149) \approx -26.0423, \quad f(5) = -18.
$$

So $f$ has maximum $\approx 2.0423$ at $x \approx 0.0851$ and minimum $\approx -26.0423$ at $x \approx 3.9149$.

**(b)** The critical points of $g = |f|$ are those of $f$ together with the zeros of $f$, which are $x \approx -0.4836$ and $x \approx 0.7172$ in $[-1,5]$ (the third zero is $\approx 5.7664$, outside). Since $g \ge 0$ and $g$ vanishes at those two points:

- maximum $g \approx 26.0423$ at $x \approx 3.9149$,
- minimum $g = 0$ at $x \approx -0.4836$ and $x \approx 0.7172$.

$$\boxed{\text{(a) max } \approx 2.0423 \text{ at } x \approx 0.0851,\ \min \approx -26.0423 \text{ at } x \approx 3.9149;\ \text{(b) max } \approx 26.0423,\ \min 0}$$
