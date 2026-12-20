---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q231"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 6, Review and Preview Problems (Ch. 5 to Ch. 6)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-preview"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q231.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 333)"
rubric_files: []
has_diagram: false
---

## Problem

For Problems 5-8, let $F(x) = \int_{1}^{x} \frac{1}{t}\,dt$ and find the following.

$$D_x F(x^2)$$

## Hint

Combine the chain rule with the Fundamental Theorem of Calculus, since the upper limit is $x^2$.

## Solution

Let $u = x^2$. By the chain rule and the Fundamental Theorem of Calculus,
$$D_x F(x^2) = F'(x^2)\cdot \frac{du}{dx} = F'(x^2)\cdot 2x.$$
From $F'(u) = \frac{1}{u}$,
$$D_x F(x^2) = \frac{1}{x^2}\cdot 2x = \frac{2}{x}, \quad x \ne 0.$$
Equivalently, $F(x^2) = \ln(x^2) = 2\ln|x|$, whose derivative is $\frac{2}{x}$.

$$\boxed{\frac{2}{x} \text{ for } x \ne 0}$$
