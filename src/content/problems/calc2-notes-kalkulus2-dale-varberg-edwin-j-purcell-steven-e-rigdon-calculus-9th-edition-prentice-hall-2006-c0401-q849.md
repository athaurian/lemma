---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q849"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 49
question_label: "8.2 Exercise 49"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q849.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 442)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

49. Find the absolute maximum and minimum points (if they exist) for $f(x) = (x^{25} + x^3 + 2^x)e^{-x}$ on $[0, \infty)$.

## Hint

Compute $f'(x)$ and locate its zeros numerically (a CAS is expected). Compare the values at the critical points and at $x = 0$.

## Solution

Differentiate:
$$f'(x) = e^{-x}\left[25x^{24} + 3x^2 + 2^x \ln 2 - x^{25} - x^3 - 2^x\right]$$
The bracket is dominated by $-x^{25} + 25x^{24} = x^{24}(25 - x)$, so $f'$ is negative near $x = 0$, positive for moderate $x$, and negative for $x > 26$. Numerically the bracket has exactly two zeros on $(0, \infty)$:
$$x_1 \approx 0.393177, \qquad x_2 \approx 25.0000 \ (25 - 3\times 10^{-27})$$
with
$$f(x_1) \approx 0.927368, \qquad f(x_2) \approx 1.2335 \times 10^{24}$$
Also $f(0) = 1$ and $f(x) \to 0$ as $x \to \infty$ (each term $x^m e^{-x}$ and $(2/e)^x$ tends to $0$). Hence:
- $f'$ changes from $-$ to $+$ at $x_1$, and $f(x_1) < f(0)$, so the absolute minimum is at $x_1 \approx 0.393177$ with value $\approx 0.927368$.
- $f'$ changes from $+$ to $-$ at $x_2$, and all other values are far smaller, so the absolute maximum is at $x_2 \approx 25$ with value $\approx 1.2335 \times 10^{24}$.

$$\boxed{\text{min } (0.393177, 0.927368), \quad \text{max } (25.0000, 1.2335 \times 10^{24})}$$
