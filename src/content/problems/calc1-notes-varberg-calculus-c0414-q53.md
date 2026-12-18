---
id: "calc1-notes-varberg-calculus-c0414-q53"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 43
question_label: "Sample Test Problem 43"
points: null
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0414-q53.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Express the partial fraction decomposition of each rational function without computing the exact coefficients. For example,
$$\frac{3x+1}{(x-1)^2} = \frac{A}{x-1} + \frac{B}{(x-1)^2}.$$

(a) $\dfrac{3-4x^2}{(2x+1)^3}$

(b) $\dfrac{7x-41}{(x-1)^2(2-x)^3}$

(c) $\dfrac{3x+1}{(x^2+x+10)^2}$

(d) $\dfrac{(x+1)^2}{(x^2-x+10)^2(1-x^2)^2}$

(e) $\dfrac{x^5}{(x+3)^4(x^2+2x+10)^2}$

(f) $\dfrac{(13x^2+2x-12)^2}{(2x^2+x+10)^3}$

## Hint

Write one term per power of each repeated linear factor, and one term with a linear numerator per power of each irreducible quadratic factor.

## Solution

(a) The denominator is a repeated linear factor,
$$\frac{3-4x^2}{(2x+1)^3} = \boxed{\frac{A}{2x+1} + \frac{B}{(2x+1)^2} + \frac{C}{(2x+1)^3}}.$$

(b) Both factors are repeated linear factors,
$$\frac{7x-41}{(x-1)^2(2-x)^3} = \boxed{\frac{A}{x-1} + \frac{B}{(x-1)^2} + \frac{C}{2-x} + \frac{D}{(2-x)^2} + \frac{E}{(2-x)^3}}.$$

(c) The quadratic factor is repeated,
$$\frac{3x+1}{(x^2+x+10)^2} = \boxed{\frac{Ax+B}{x^2+x+10} + \frac{Cx+D}{(x^2+x+10)^2}}.$$

(d) Since $1-x^2 = (1-x)(1+x)$,
$$\frac{(x+1)^2}{(x^2-x+10)^2(1-x^2)^2} = \boxed{\frac{Ax+B}{x^2-x+10} + \frac{Cx+D}{(x^2-x+10)^2} + \frac{E}{1-x} + \frac{F}{(1-x)^2} + \frac{G}{1+x} + \frac{H}{(1+x)^2}}.$$
Because the numerator contains the factor $(x+1)^2 = (1+x)^2$, the terms over powers of $1+x$ cancel, but the form above is complete as printed.

(e)
$$\frac{x^5}{(x+3)^4(x^2+2x+10)^2} = \boxed{\frac{A}{x+3} + \frac{B}{(x+3)^2} + \frac{C}{(x+3)^3} + \frac{D}{(x+3)^4} + \frac{Ex+F}{x^2+2x+10} + \frac{Gx+H}{(x^2+2x+10)^2}}.$$

(f)
$$\frac{(13x^2+2x-12)^2}{(2x^2+x+10)^3} = \boxed{\frac{Ax+B}{2x^2+x+10} + \frac{Cx+D}{(2x^2+x+10)^2} + \frac{Ex+F}{(2x^2+x+10)^3}}.$$
