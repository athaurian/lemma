---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q416"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 16
question_label: "7.6 Exercise 16"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q416.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 13-30, use the table of integrals on the inside back cover, perhaps combined with a substitution, to evaluate the given integrals.

(a) $\int \frac{dx}{5x^2-11}$

(b) $\int \frac{x}{5x^4-11}\,dx$

## Hint

Write $5x^2-11 = 5\left(x^2-\frac{11}{5}\right)$ and use $\int \frac{du}{u^2-a^2} = \frac{1}{2a}\ln\left|\frac{u-a}{u+a}\right| + C$.

## Solution

(a) Write $5x^2-11 = 5\left(x^2-\frac{11}{5}\right)$ with $a = \sqrt{11/5} = \sqrt{55}/5$. Then

$$\int \frac{dx}{5x^2-11} = \frac{1}{5}\cdot\frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right| + C = \frac{1}{2\sqrt{55}}\ln\left|\frac{\sqrt{5}\,x-\sqrt{11}}{\sqrt{5}\,x+\sqrt{11}}\right| + C,$$

using $\frac{1}{10a} = \frac{1}{2\sqrt{55}}$ and $\frac{x-a}{x+a} = \frac{\sqrt{5}x-\sqrt{11}}{\sqrt{5}x+\sqrt{11}}$. Thus

$$\text{(a)} = \boxed{\frac{1}{2\sqrt{55}}\ln\left|\frac{\sqrt{5}\,x-\sqrt{11}}{\sqrt{5}\,x+\sqrt{11}}\right| + C}$$

(b) Let $u = x^2$, so $du = 2x\,dx$. Then

$$\int \frac{x}{5x^4-11}\,dx = \frac{1}{2}\int \frac{du}{5u^2-11} = \frac{1}{4\sqrt{55}}\ln\left|\frac{\sqrt{5}\,x^2-\sqrt{11}}{\sqrt{5}\,x^2+\sqrt{11}}\right| + C$$

by the result of (a), that is,

$$\text{(b)} = \boxed{\frac{1}{4\sqrt{55}}\ln\left|\frac{\sqrt{5}\,x^2-\sqrt{11}}{\sqrt{5}\,x^2+\sqrt{11}}\right| + C}$$
