---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q832"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 32
question_label: "8.2 Exercise 32"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q832.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*Find each limit in Problems 1-40. Be sure you have an indeterminate form before applying l'Hôpital's Rule.*

$$\lim_{x \to 1} \left(\frac{1}{x - 1} - \frac{x}{\ln x}\right)$$

## Hint

This is $\infty - \infty$. Combine over $(x-1)\ln x$ and expand both numerator and denominator around $x = 1$.

## Solution

$$\frac{1}{x - 1} - \frac{x}{\ln x} = \frac{\ln x - x(x - 1)}{(x - 1)\ln x}$$

The form is $0/0$. Put $u = x - 1 \to 0$ and use the expansions

$$\ln(1 + u) = u - \frac{u^2}{2} + \frac{u^3}{3} - \cdots$$

Numerator:

$$\ln x - x(x-1) = \left(u - \frac{u^2}{2} + \frac{u^3}{3} - \cdots\right) - (1 + u)u = -\frac{3u^2}{2} + \frac{u^3}{3} - \cdots$$

Denominator:

$$(x - 1)\ln x = u\left(u - \frac{u^2}{2} + \cdots\right) = u^2 - \frac{u^3}{2} + \cdots$$

Therefore

$$\lim_{x \to 1} \frac{\ln x - x(x-1)}{(x-1)\ln x} = \lim_{u \to 0} \frac{-\frac{3}{2}u^2 + \frac{u^3}{3} - \cdots}{u^2 - \frac{u^3}{2} + \cdots} = \frac{-3/2}{1} = -\frac{3}{2}$$

$$\boxed{-\frac{3}{2}}$$
