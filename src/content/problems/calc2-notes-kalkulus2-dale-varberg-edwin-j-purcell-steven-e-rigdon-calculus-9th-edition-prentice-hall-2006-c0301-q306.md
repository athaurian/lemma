---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q306"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 60
question_label: "60"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q306.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 340)"
rubric_files: []
has_diagram: false
---
## Problem

Follow the directions of Problem 59 for $f(x) = x\ln x$ and $g(x) = \sqrt{x}\ln x$.

## Hint

Here $f - g = (x - \sqrt{x})\ln x \ge 0$ on $(0, 1]$. Use $\int x^p\ln x\,dx = \frac{x^{p+1}\ln x}{p+1} - \frac{x^{p+1}}{(p+1)^2}$ for the area, then maximize the difference numerically.

## Solution

On $(0, 1]$, $\ln x \le 0$ and $x - \sqrt{x} \le 0$, so
$$f(x) - g(x) = (x - \sqrt{x})\ln x = (\sqrt{x} - x)(-\ln x) \ge 0.$$
The curves meet at $x = 1$, where both values are $0$, and both tend to $0$ as $x \to 0^+$.

(a) The area is
$$A = \int_0^1 (\sqrt{x} - x)(-\ln x)\,dx = -\int_0^1 x^{1/2}\ln x\,dx + \int_0^1 x\ln x\,dx.$$
With $\int_0^1 x^p\ln x\,dx = -\frac{1}{(p+1)^2}$:
$$A = -\left(-\frac{1}{(3/2)^2}\right) + \left(-\frac{1}{4}\right) = \frac{4}{9} - \frac{1}{4} = \frac{7}{36} \approx 0.1944.$$

(b) Let $h(x) = (\sqrt{x} - x)(-\ln x)$. Then
$$h'(x) = \left(1 - \frac{1}{2\sqrt{x}}\right)(-\ln x) - \frac{\sqrt{x} - x}{x}.$$
Setting $h'(x) = 0$ gives the numerical root $x \approx 0.05551$ (no closed form). Since $h = 0$ at both ends and $h > 0$ inside, this is the maximum:
$$h(0.05551) \approx 0.5207.$$

$$\boxed{\text{(a) } \frac{7}{36} \qquad \text{(b) } \approx 0.5207 \text{ at } x \approx 0.05551}$$
