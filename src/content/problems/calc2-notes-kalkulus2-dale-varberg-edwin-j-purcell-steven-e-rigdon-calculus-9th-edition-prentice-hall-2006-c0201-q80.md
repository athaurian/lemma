---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q80"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.8 - Antiderivatives"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 41
question_label: "3.8 Exercise 41"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q80.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 212)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 37-42, $f''(x)$ is given. Find $f(x)$ by antidifferentiating twice. Note that in this case your answer should involve two arbitrary constants, one from each antidifferentiation. For example, if $f''(x) = x$, then $f'(x) = x^2/2 + C_1$ and $f(x) = x^3/6 + C_1x + C_2$. The constants $C_1$ and $C_2$ cannot be combined because $C_1x$ is not a constant.

$$f''(x) = \frac{x^4 + 1}{x^3}$$

## Hint

Divide first: $\frac{x^4+1}{x^3} = x + x^{-3}$.

## Solution

Divide: $f''(x) = x + x^{-3}$. Then
$$f'(x) = \frac{x^2}{2} - \frac{1}{2x^2} + C_1,$$
$$\boxed{f(x) = \frac{x^3}{6} + \frac{1}{2x} + C_1x + C_2}.$$
