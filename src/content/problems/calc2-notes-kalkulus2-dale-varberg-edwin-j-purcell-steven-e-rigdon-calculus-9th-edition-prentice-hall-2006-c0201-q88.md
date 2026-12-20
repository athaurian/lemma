---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q88"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.8 - Antiderivatives"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 49
question_label: "3.8 Exercise 49"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 212)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove the formula
$$\int f^{m-1}(x)g^{n-1}(x)\left[nf(x)g'(x) + mg(x)f'(x)\right]dx = f^m(x)g^n(x) + C.$$

## Hint

Differentiate $f^m(x)g^n(x)$ with the product and chain rules.

## Solution

Differentiate $f^m g^n$:
$$\frac{d}{dx}\left[f^m(x)g^n(x)\right] = mf^{m-1}(x)f'(x)g^n(x) + nf^m(x)g^{n-1}(x)g'(x) = f^{m-1}(x)g^{n-1}(x)\left[mg(x)f'(x) + nf(x)g'(x)\right].$$
The integrand is exactly this derivative, so the formula holds for all real exponents $m, n$ for which the powers are defined.
