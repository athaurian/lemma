---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q190"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 24
question_label: "4.6 Exercise 24"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q190.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

It is interesting that a modified version of the Trapezoidal Rule turns out to be in general more accurate than the Parabolic Rule. This version says that
$$\int_a^b f(x)\,dx \approx T - \frac{[f'(b) - f'(a)]h^2}{12}$$
where $T$ is the standard trapezoidal estimate.

(a) Use this formula with $n = 8$ to estimate $\displaystyle\int_1^3 x^4\,dx$ and note its remarkable accuracy.

(b) Use this formula with $n = 12$ to estimate $\displaystyle\int_0^\pi \sin x\,dx$.

## Hint

For (a), $h = 1/4$ and $f'(x) = 4x^3$. For (b), $h = \pi/12$ and $f'(x) = \cos x$.

## Solution

(a) With $n = 8$, $h = \frac{2}{8} = \frac{1}{4}$, and $f'(x) = 4x^3$, so $f'(3) - f'(1) = 108 - 4 = 104$.
$$T_8 = \frac{1/4}{2}\left[1 + 3^4 + 2\sum_{k=1}^{7} x_k^4\right] = 48.94140625.$$
The correction is $\frac{104\cdot(1/4)^2}{12} = \frac{13}{24} \approx 0.541667$, so
$$\int_1^3 x^4\,dx \approx 48.94140625 - 0.541667 = \boxed{48.39973958}.$$
The exact value is $\frac{3^5 - 1}{5} = 48.4$, so the modified estimate is off by only $0.00026$, versus $0.54$ for the plain Trapezoidal Rule.

(b) With $n = 12$, $h = \frac{\pi}{12}$, and $f'(x) = \cos x$, so $f'(\pi) - f'(0) = -1 - 1 = -2$.
$$T_{12} = \frac{\pi/12}{2}\left[\sin 0 + \sin\pi + 2\sum_{k=1}^{11}\sin\frac{k\pi}{12}\right] \approx 1.98856378.$$
The correction is $\frac{-2\cdot(\pi/12)^2}{12} \approx -0.011423$, so
$$\int_0^\pi \sin x\,dx \approx 1.98856378 + 0.011423 = \boxed{1.99998693}.$$
The exact value is $2$, so the error is about $1.3\times 10^{-5}$.
