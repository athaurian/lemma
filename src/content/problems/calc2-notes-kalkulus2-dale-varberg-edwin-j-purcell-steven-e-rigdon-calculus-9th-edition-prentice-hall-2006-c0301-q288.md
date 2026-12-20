---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q288"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 42
question_label: "42"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q288.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 340)"
rubric_files: []
has_diagram: false
---
## Problem

The rate of transmission in a telegraph cable is observed to be proportional to $x^2\ln(1/x)$, where $x$ is the ratio of the radius of the core to the thickness of the insulation ($0 < x < 1$). What value of $x$ gives the maximum rate of transmission?

## Hint

Maximize $T(x) = kx^2\ln\frac{1}{x} = -kx^2\ln x$ for $0 < x < 1$, with $k > 0$.

## Solution

Write $T(x) = kx^2\ln\frac{1}{x} = -kx^2\ln x$ with $k > 0$. Differentiate:
$$T'(x) = -k\left(2x\ln x + x^2 \cdot \frac{1}{x}\right) = -kx(2\ln x + 1).$$

Since $x > 0$, $T'(x) = 0$ exactly when $2\ln x + 1 = 0$, that is $x = e^{-1/2} = \frac{1}{\sqrt{e}} \approx 0.607$.

For the second derivative,
$$T''(x) = -k(2\ln x + 3),$$
and at $x = e^{-1/2}$, $T'' = -2k < 0$, so this point is a maximum. As $x \to 0^+$ and as $x \to 1^-$ the rate tends to $0$, so the maximum is absolute.

$$\boxed{x = \frac{1}{\sqrt{e}} \approx 0.607}$$
