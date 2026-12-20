---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q304"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 58
question_label: "58"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q304.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 340)"
rubric_files: []
has_diagram: false
---
## Problem

Let $f(x) = \cos(\ln x)$.

(a) Find the absolute extreme points on $[0.1, 20]$.

(b) Find the absolute extreme points on $[0.01, 20]$.

(c) Evaluate $\displaystyle\int_{0.1}^{20} \cos(\ln x)\,dx$.

## Hint

$f'(x) = -\frac{\sin(\ln x)}{x}$, so the critical points are $x = e^{k\pi}$. For (c), an antiderivative is $\frac{x}{2}(\cos\ln x + \sin\ln x)$.

## Solution

The critical points satisfy $\sin(\ln x) = 0$, that is $\ln x = k\pi$ and $x = e^{k\pi}$. Note $f(e^{k\pi}) = \cos(k\pi) = (-1)^k$.

(a) On $[0.1, 20]$ the only critical point is $x = e^{0} = 1$, since $e^{-\pi} \approx 0.0432 < 0.1$ and $e^{\pi} \approx 23.1 > 20$. The candidate values are
$$f(0.1) = \cos(\ln 0.1) \approx -0.6682, \quad f(1) = 1, \quad f(20) = \cos(\ln 20) \approx -0.9894.$$
Absolute maximum $1$ at $(1, 1)$, absolute minimum $\cos(\ln 20) \approx -0.9894$ at $(20, \cos\ln 20)$.

(b) On $[0.01, 20]$ the critical point $x = e^{-\pi} \approx 0.0432$ is now included, where $f = \cos(-\pi) = -1$. Also $f(0.01) = \cos(\ln 0.01) \approx -0.1070$. Hence the absolute maximum is still $1$ at $(1, 1)$, and the absolute minimum is $-1$ at $(e^{-\pi}, -1) \approx (0.0432, -1)$.

(c) An antiderivative of $\cos(\ln x)$ is $\frac{x}{2}(\cos\ln x + \sin\ln x)$, because its derivative is $\frac{1}{2}(\cos\ln x + \sin\ln x) + \frac{x}{2}\cdot\frac{-\sin\ln x + \cos\ln x}{x} = \cos\ln x$. Therefore
$$\int_{0.1}^{20}\cos(\ln x)\,dx = \left[\frac{x}{2}(\cos\ln x + \sin\ln x)\right]_{0.1}^{20} \approx -8.3698.$$

$$\boxed{\text{(a) max } 1 \text{ at } x = 1, \text{ min } \cos\ln 20 \approx -0.9894 \text{ at } x = 20 \qquad \text{(b) max } 1 \text{ at } x = 1, \text{ min } -1 \text{ at } x = e^{-\pi} \qquad \text{(c) } -8.3698}$$
