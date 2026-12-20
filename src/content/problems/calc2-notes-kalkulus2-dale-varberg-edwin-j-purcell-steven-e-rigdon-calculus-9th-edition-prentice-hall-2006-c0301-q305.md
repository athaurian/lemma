---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q305"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 59
question_label: "59"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q305.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 340)"
rubric_files: []
has_diagram: false
---
## Problem

Draw the graphs of $f(x) = x\ln(1/x)$ and $g(x) = x^2\ln(1/x)$ on $(0, 1]$.

(a) Find the area of the region between these curves on $(0, 1]$.

(b) Find the absolute maximum value of $|f(x) - g(x)|$ on $(0, 1]$.

## Hint

Write $f(x) = -x\ln x$ and $g(x) = -x^2\ln x$, and note that $f - g = x(1 - x)(-\ln x) \ge 0$ on $(0, 1]$. For (b), maximize this difference.

## Solution

On $(0, 1]$, $f(x) = -x\ln x$ and $g(x) = -x^2\ln x$, so
$$f(x) - g(x) = -x\ln x + x^2\ln x = x(1 - x)(-\ln x) \ge 0.$$
Thus $f$ lies above $g$, and both curves meet at $x = 1$ (both values $0$). As $x \to 0^+$ both functions tend to $0$.

(a) The area is
$$A = \int_0^1 x(1 - x)(-\ln x)\,dx = -\int_0^1 x\ln x\,dx + \int_0^1 x^2\ln x\,dx.$$
Using $\int_0^1 x^p\ln x\,dx = -\frac{1}{(p+1)^2}$:
$$A = -\left(-\frac{1}{4}\right) + \left(-\frac{1}{9}\right) = \frac{1}{4} - \frac{1}{9} = \frac{5}{36} \approx 0.1389.$$

(b) Let $h(x) = x(1 - x)(-\ln x) = (x - x^2)(-\ln x)$. Then
$$h'(x) = (1 - 2x)(-\ln x) - (x - x^2)\cdot\frac{1}{x} = (2x - 1)\ln x + x - 1.$$
Setting $h'(x) = 0$ gives the numerical root $x \approx 0.2356$ (there is no closed form). Since $h = 0$ at both ends of the interval and $h > 0$ inside, this critical point gives the maximum:
$$h(0.2356) \approx 0.2603.$$

$$\boxed{\text{(a) } \frac{5}{36} \qquad \text{(b) } \approx 0.2603 \text{ at } x \approx 0.2356}$$
