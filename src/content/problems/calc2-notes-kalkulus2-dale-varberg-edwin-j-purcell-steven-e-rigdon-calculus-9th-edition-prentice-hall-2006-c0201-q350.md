---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q350"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.2 - The Definite Integral"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 32
question_label: "4.2 Exercise 32"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 240)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $f$ be an odd function and $g$ be an even function, and suppose that $\int_0^1 |f(x)|\,dx = \int_0^1 g(x)\,dx = 3$. Use geometric reasoning to calculate each of the following.

(a) $$\int_{-1}^{1}f(x)\,dx$$

(b) $$\int_{-1}^{1}g(x)\,dx$$

(c) $$\int_{-1}^{1}|f(x)|\,dx$$

(d) $$\int_{-1}^{1}[-g(x)]\,dx$$

(e) $$\int_{-1}^{1}xg(x)\,dx$$

(f) $$\int_{-1}^{1}f^3(x)g(x)\,dx$$

## Hint

Odd functions integrate to zero over symmetric intervals; even functions double.

## Solution

Use the symmetry facts: $\int_{-a}^{a}(\text{odd}) = 0$ and $\int_{-a}^{a}(\text{even}) = 2\int_0^a$.

**(a)** $f$ is odd: $\boxed{0}$.

**(b)** $g$ is even: $2\int_0^1 g = \boxed{6}$.

**(c)** $|f|$ is even: $2\int_0^1|f| = \boxed{6}$.

**(d)** $-g$ is even: $2\int_0^1(-g) = \boxed{-6}$.

**(e)** $x$ is odd and $g$ is even, so $xg(x)$ is odd: $\boxed{0}$.

**(f)** $f^3$ is odd and $g$ is even, so $f^3(x)g(x)$ is odd: $\boxed{0}$.
