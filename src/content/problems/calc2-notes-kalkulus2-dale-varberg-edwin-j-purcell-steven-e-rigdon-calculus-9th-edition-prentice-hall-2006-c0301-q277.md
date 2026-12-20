---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q277"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q277.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 339)"
rubric_files: []
has_diagram: false
---
## Problem

In Problems 31–34, find $dy/dx$ by logarithmic differentiation (see Example 8).

$y = \frac{x + 11}{\sqrt[3]{x^3 - 4}}$

## Hint

Take $\ln y = \ln(x + 11) - \frac{1}{3}\ln(x^3 - 4)$, differentiate implicitly, then multiply by $y$.

## Solution

For $x > \sqrt[3]{4}$,
$$\ln y = \ln(x + 11) - \frac{1}{3}\ln(x^3 - 4).$$

Differentiate both sides:
$$\frac{1}{y}\frac{dy}{dx} = \frac{1}{x + 11} - \frac{1}{3} \cdot \frac{3x^2}{x^3 - 4} = \frac{1}{x + 11} - \frac{x^2}{x^3 - 4}.$$

Multiplying by $y$:
$$\frac{dy}{dx} = \frac{x + 11}{\sqrt[3]{x^3 - 4}}\left(\frac{1}{x + 11} - \frac{x^2}{x^3 - 4}\right).$$

$$\boxed{\frac{dy}{dx} = \frac{x + 11}{\sqrt[3]{x^3 - 4}}\left(\frac{1}{x + 11} - \frac{x^2}{x^3 - 4}\right)}$$
