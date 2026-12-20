---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q278"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q278.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 339)"
rubric_files: []
has_diagram: false
---
## Problem

In Problems 31–34, find $dy/dx$ by logarithmic differentiation (see Example 8).

$y = (x^2 + 3x)(x - 2)(x^2 + 1)$

## Hint

Take the logarithm of the product, which turns it into a sum of logarithms.

## Solution

$$\ln y = \ln(x^2 + 3x) + \ln(x - 2) + \ln(x^2 + 1).$$

Differentiate both sides:
$$\frac{1}{y}\frac{dy}{dx} = \frac{2x + 3}{x^2 + 3x} + \frac{1}{x - 2} + \frac{2x}{x^2 + 1}.$$

Hence
$$\frac{dy}{dx} = (x^2 + 3x)(x - 2)(x^2 + 1)\left(\frac{2x + 3}{x^2 + 3x} + \frac{1}{x - 2} + \frac{2x}{x^2 + 1}\right).$$

$$\boxed{\frac{dy}{dx} = (x^2 + 3x)(x - 2)(x^2 + 1)\left(\frac{2x + 3}{x^2 + 3x} + \frac{1}{x - 2} + \frac{2x}{x^2 + 1}\right)}$$
