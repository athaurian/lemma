---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q287"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q287.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 340)"
rubric_files: []
has_diagram: false
---
## Problem

Find all local extreme values of $f(x) = 2x^2\ln x - x^2$ on its domain.

## Hint

The domain is $x > 0$. Differentiate, solve $f'(x) = 0$, and classify with the second derivative.

## Solution

The domain is $x > 0$. Differentiate:
$f'(x) = 4x\ln x + 2x - 2x = 4x\ln x.$

Since $x > 0$, the only critical point satisfies $\ln x = 0$, that is $x = 1$.

The second derivative is
$f''(x) = 4\ln x + 4,$
and at $x = 1$ this gives $f'' = 4 > 0$, so the critical point is a local minimum.

The value is
$f(1) = 2(1)(0) - 1 = -1.$

Since $f(x) \to 0$ as $x \to 0^+$ (because $x^2\ln x \to 0$) and $f(x) \to \infty$ as $x \to \infty$, this local minimum is in fact the absolute minimum.

$\boxed{\text{minimum } -1 \text{ at } x = 1}$
