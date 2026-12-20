---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q295"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 49
question_label: "49"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q295.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 340)"
rubric_files: []
has_diagram: false
---
## Problem

Find and simplify $f'(1)$.

(a) $f(x) = \ln\left(\frac{ax - b}{ax + b}\right)^c$, where $c = \frac{a^2 - b^2}{2ab}$.

(b) $f(x) = \displaystyle\int_1^u \cos^2 t\,dt$, where $u = \ln(x^2 + x - 1)$.

## Hint

For (a), use $\ln(u^c) = c\ln u$ and split the quotient into a difference of logarithms. For (b), use the Fundamental Theorem of Calculus with the chain rule.

## Solution

(a) Since $\ln\left(\frac{ax - b}{ax + b}\right)^c = c\left[\ln(ax - b) - \ln(ax + b)\right]$,
$$f'(x) = c\left[\frac{a}{ax - b} - \frac{a}{ax + b}\right] = ac \cdot \frac{(ax + b) - (ax - b)}{(ax - b)(ax + b)} = ac \cdot \frac{2b}{a^2x^2 - b^2}.$$
With $c = \frac{a^2 - b^2}{2ab}$, we get $ac \cdot 2b = a \cdot \frac{a^2 - b^2}{2ab}\cdot 2b = a^2 - b^2$, so
$$f'(x) = \frac{a^2 - b^2}{a^2x^2 - b^2}.$$
At $x = 1$ the numerator and denominator coincide, hence $f'(1) = 1$.

(b) By the Fundamental Theorem of Calculus and the chain rule,
$$f'(x) = \cos^2 u \cdot \frac{du}{dx}, \qquad u = \ln(x^2 + x - 1), \quad \frac{du}{dx} = \frac{2x + 1}{x^2 + x - 1}.$$
At $x = 1$: $u = \ln 1 = 0$, $\cos^2 0 = 1$, and $\frac{2 + 1}{1 + 1 - 1} = 3$. Hence $f'(1) = 3$.

$$\boxed{\text{(a) } f'(1) = 1 \qquad \text{(b) } f'(1) = 3}$$
