---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q232"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 6, Review and Preview Problems (Ch. 5 to Ch. 6)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-preview"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q232.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 333)"
rubric_files: []
has_diagram: false
---

## Problem

For Problems 5-8, let $F(x) = \int_{1}^{x} \frac{1}{t}\,dt$ and find the following.

$$D_x F(x^3)$$

## Hint

Combine the chain rule with the Fundamental Theorem of Calculus, since the upper limit is $x^3$.

## Solution

Let $u = x^3$. By the chain rule and the Fundamental Theorem of Calculus,
$$D_x F(x^3) = F'(x^3)\cdot \frac{du}{dx} = F'(x^3)\cdot 3x^2.$$
From $F'(u) = \frac{1}{u}$,
$$D_x F(x^3) = \frac{1}{x^3}\cdot 3x^2 = \frac{3}{x}, \quad x > 0.$$
The domain is $x > 0$ because $F$ is defined only for positive arguments, so $x^3 > 0$. Equivalently, $F(x^3) = \ln(x^3) = 3\ln x$, whose derivative is $\frac{3}{x}$.

$$\boxed{\frac{3}{x} \text{ for } x > 0}$$
