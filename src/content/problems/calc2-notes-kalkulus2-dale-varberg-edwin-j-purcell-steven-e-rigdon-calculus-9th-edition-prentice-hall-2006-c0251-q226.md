---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q226"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 29
question_label: "4.7 Concepts Test 29"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "false"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 271)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $F(x)$ is an antiderivative of $f(x)$, then
$$\int f(x)\frac{d}{dx}f(x)\,dx = \tfrac{1}{2}F^2(x) + C.$$

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

Use $\frac{d}{dx}f(x) = f'(x)$ and $F' = f$.

## Solution

**False.** The integrand is $f(x)f'(x)$, so
$$\int f(x)f'(x)\,dx = \tfrac{1}{2}f^2(x) + C,$$
not $\tfrac{1}{2}F^2(x) + C$. Counterexample: $f(x) = x$, $F(x) = \frac{x^2}{2}$ gives $\int x\,dx = \frac{x^2}{2} + C$, while $\frac{1}{2}F^2(x) = \frac{x^4}{8}$.
