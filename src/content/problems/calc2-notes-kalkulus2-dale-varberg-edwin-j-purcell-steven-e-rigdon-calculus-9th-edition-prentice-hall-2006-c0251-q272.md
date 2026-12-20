---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q272"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 29
question_label: "Sample Test 29"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q272.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 272)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find $G'(x)$ for each function $G$.

(a) $\displaystyle G(x) = \int_1^x \sin^2 z\,dz$

(b) $\displaystyle G(x) = \int_x^{x+1} f(z)\,dz$

(c) $\displaystyle G(x) = \frac1x\int_0^x f(z)\,dz$

(d) $\displaystyle G(x) = \int_0^x \left(\int_0^u f(t)\,dt\right)du$

(e) $\displaystyle G(x) = \int_0^{g(x)} \left(\frac{d}{du}g(u)\right)du$

(f) $\displaystyle G(x) = \int_0^{-x} f(-t)\,dt$

## Hint

Differentiate each limit that depends on $x$. In (c), use the product (or quotient) rule as well.

## Solution

**(a)** $G'(x) = \sin^2 x$.

**(b)** $G'(x) = f(x + 1) - f(x)$.

**(c)** Write $G = \frac{H}{x}$ with $H = \int_0^x f$. Then
$$G'(x) = \frac{1}{x}H'(x) - \frac{1}{x^2}H(x) = \boxed{\frac{f(x)}{x} - \frac{1}{x^2}\int_0^x f(z)\,dz}.$$

**(d)** $G'(x) = \int_0^x f(t)\,dt$ (the outer integrand at $u = x$).

**(e)** Since $\int_0^{g(x)} g'(u)\,du = g(g(x)) - g(0)$, the chain rule gives
$$G'(x) = \boxed{g'(g(x))\,g'(x)}.$$

**(f)** Substitute $w = -t$: $G(x) = -\int_0^x f(w)\,dw$, so $G'(x) = \boxed{-f(x)}$.
