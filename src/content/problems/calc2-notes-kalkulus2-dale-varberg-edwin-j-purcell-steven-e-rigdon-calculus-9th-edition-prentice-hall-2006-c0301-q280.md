---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q280"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q280.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 339)"
rubric_files: []
has_diagram: false
---
## Problem

In Problems 31–34, find $dy/dx$ by logarithmic differentiation (see Example 8).

$y = \frac{(x^2 + 3)^{2/3}(3x + 2)^2}{\sqrt{x + 1}}$

## Hint

Take logarithms to turn the powers, product and quotient into a sum.

## Solution

For $x > -1$,
$$\ln y = \frac{2}{3}\ln(x^2 + 3) + 2\ln(3x + 2) - \frac{1}{2}\ln(x + 1).$$

Differentiate both sides:
$$\frac{1}{y}\frac{dy}{dx} = \frac{2}{3} \cdot \frac{2x}{x^2 + 3} + 2 \cdot \frac{3}{3x + 2} - \frac{1}{2} \cdot \frac{1}{x + 1} = \frac{4x}{3(x^2 + 3)} + \frac{6}{3x + 2} - \frac{1}{2(x + 1)}.$$

Multiplying by $y$:
$$\frac{dy}{dx} = \frac{(x^2 + 3)^{2/3}(3x + 2)^2}{\sqrt{x + 1}}\left(\frac{4x}{3(x^2 + 3)} + \frac{6}{3x + 2} - \frac{1}{2(x + 1)}\right).$$

$$\boxed{\frac{dy}{dx} = \frac{(x^2 + 3)^{2/3}(3x + 2)^2}{\sqrt{x + 1}}\left(\frac{4x}{3(x^2 + 3)} + \frac{6}{3x + 2} - \frac{1}{2(x + 1)}\right)}$$
