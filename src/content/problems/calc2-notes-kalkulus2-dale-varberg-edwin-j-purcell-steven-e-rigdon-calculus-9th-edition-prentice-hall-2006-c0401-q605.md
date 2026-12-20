---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q605"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 43
question_label: "7.7 Sample Test Problem 43"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 430)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Express the partial fraction decomposition of each rational function without computing the exact coefficients. For example,

$$\frac{3x+1}{(x-1)^2} = \frac{A}{x-1}+\frac{B}{(x-1)^2}.$$

(a) $\dfrac{3-4x^2}{(2x+1)^3}$

(b) $\dfrac{7x-41}{(x-1)^2(2-x)^3}$

(c) $\dfrac{3x+1}{(x^2+x+10)^2}$

(d) $\dfrac{(x+1)^2}{(x^2-x+10)^2(1-x^2)^2}$

(e) $\dfrac{x^5}{(x+3)^4(x^2+2x+10)^2}$

(f) $\dfrac{(3x^2+2x-1)^2}{(2x^2+x+10)^3}$

## Hint

For each factor, write one term per power, with a linear numerator for each irreducible quadratic factor.

## Solution

Each repeated linear factor $(ax+b)^m$ contributes $\frac{A_1}{ax+b}+\cdots+\frac{A_m}{(ax+b)^m}$, and each repeated irreducible quadratic factor $(ax^2+bx+c)^m$ contributes $\frac{B_1x+C_1}{ax^2+bx+c}+\cdots+\frac{B_mx+C_m}{(ax^2+bx+c)^m}$.

(a)

$$\frac{3-4x^2}{(2x+1)^3} = \frac{A}{2x+1}+\frac{B}{(2x+1)^2}+\frac{C}{(2x+1)^3}$$

(b)

$$\frac{7x-41}{(x-1)^2(2-x)^3} = \frac{A}{x-1}+\frac{B}{(x-1)^2}+\frac{C}{2-x}+\frac{D}{(2-x)^2}+\frac{E}{(2-x)^3}$$

(c)

$$\frac{3x+1}{(x^2+x+10)^2} = \frac{Ax+B}{x^2+x+10}+\frac{Cx+D}{(x^2+x+10)^2}$$

(d) Since $1-x^2 = (1-x)(1+x)$,

$$\frac{(x+1)^2}{(x^2-x+10)^2(1-x^2)^2} = \frac{Ax+B}{x^2-x+10}+\frac{Cx+D}{(x^2-x+10)^2}+\frac{E}{1-x}+\frac{F}{(1-x)^2}+\frac{G}{1+x}+\frac{H}{(1+x)^2}$$

(e)

$$\frac{x^5}{(x+3)^4(x^2+2x+10)^2} = \frac{A}{x+3}+\frac{B}{(x+3)^2}+\frac{C}{(x+3)^3}+\frac{D}{(x+3)^4}+\frac{Ex+F}{x^2+2x+10}+\frac{Gx+H}{(x^2+2x+10)^2}$$

(f)

$$\frac{(3x^2+2x-1)^2}{(2x^2+x+10)^3} = \frac{Ax+B}{2x^2+x+10}+\frac{Cx+D}{(2x^2+x+10)^2}+\frac{Ex+F}{(2x^2+x+10)^3}$$
