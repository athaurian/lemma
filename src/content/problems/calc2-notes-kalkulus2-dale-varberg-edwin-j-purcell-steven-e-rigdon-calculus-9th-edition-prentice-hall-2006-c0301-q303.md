---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q303"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 57
question_label: "57"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q303.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 340)"
rubric_files: []
has_diagram: false
---
## Problem

Let $f(x) = \ln(1.5 + \sin x)$.

(a) Find the absolute extreme points on $[0, 3\pi]$.

(b) Find any inflection points on $[0, 3\pi]$.

(c) Evaluate $\displaystyle\int_0^{3\pi} \ln(1.5 + \sin x)\,dx$.

## Hint

For (a) and (b), $f'(x) = \frac{\cos x}{1.5 + \sin x}$ and $f''(x) = \frac{-1.5\sin x - 1}{(1.5 + \sin x)^2}$. For (c), the integrand has no elementary antiderivative, so use a numerical evaluation (a CAS).

## Solution

(a) Since $1.5 + \sin x \ge 0.5 > 0$,
$$f'(x) = \frac{\cos x}{1.5 + \sin x},$$
which is zero on $[0, 3\pi]$ at $x = \frac{\pi}{2}, \frac{3\pi}{2}, \frac{5\pi}{2}$. Comparing values:
$$f(0) = f(3\pi) = \ln 1.5 \approx 0.4055, \quad f\left(\frac{\pi}{2}\right) = f\left(\frac{5\pi}{2}\right) = \ln 2.5 \approx 0.9163, \quad f\left(\frac{3\pi}{2}\right) = \ln 0.5 \approx -0.6931.$$
The absolute maximum is $\ln 2.5$ at the points $\left(\frac{\pi}{2}, \ln 2.5\right)$ and $\left(\frac{5\pi}{2}, \ln 2.5\right)$, and the absolute minimum is $\ln 0.5 = -\ln 2$ at $\left(\frac{3\pi}{2}, -\ln 2\right)$.

(b) Differentiating again,
$$f''(x) = \frac{-\sin x(1.5 + \sin x) - \cos^2 x}{(1.5 + \sin x)^2} = \frac{-1.5\sin x - 1}{(1.5 + \sin x)^2},$$
which is zero when $\sin x = -\frac{2}{3}$. On $[0, 3\pi]$ this gives
$$x = \pi + \arcsin\frac{2}{3} \approx 3.8713, \qquad x = 2\pi - \arcsin\frac{2}{3} \approx 5.5535.$$
The numerator changes sign at each of these points, so both are inflection points.

(c) With a CAS,
$$\int_0^{3\pi} \ln(1.5 + \sin x)\,dx \approx 4.0422.$$
For example, $\int_0^{2\pi} \ln(1.5 + \sin x)\,dx = 2\pi\ln\frac{1.5 + \sqrt{1.25}}{2} \approx 1.6919$ for one full period, and the remaining part $\int_{2\pi}^{3\pi}$ equals $\int_0^{\pi}$, which is about $2.3503$ numerically.

$$\boxed{\text{(a) max } \ln\frac{5}{2} \text{ at } \frac{\pi}{2}, \frac{5\pi}{2} \text{ and min } -\ln 2 \text{ at } \frac{3\pi}{2} \qquad \text{(b) } x = \pi + \arcsin\frac{2}{3},\ x = 2\pi - \arcsin\frac{2}{3} \qquad \text{(c) } 4.0422}$$
