---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q419"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 19
question_label: "7.6 Exercise 19"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q419.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 13-30, use the table of integrals on the inside back cover, perhaps combined with a substitution, to evaluate the given integrals.

(a) $\int \frac{dx}{\sqrt{5+3x^2}}$

(b) $\int \frac{x}{\sqrt{5+3x^4}}\,dx$

## Hint

Use $\int \frac{du}{\sqrt{a^2+u^2}} = \ln\left(u+\sqrt{a^2+u^2}\right) + C$. For (b) substitute $u = x^2$.

## Solution

(a) Let $u = \sqrt{3}\,x$, so $du = \sqrt{3}\,dx$ and $5+3x^2 = 5+u^2$. Then

$$\int \frac{dx}{\sqrt{5+3x^2}} = \frac{1}{\sqrt{3}}\int \frac{du}{\sqrt{5+u^2}} = \frac{1}{\sqrt{3}}\ln\left(u+\sqrt{5+u^2}\right) + C,$$

so

$$\text{(a)} = \boxed{\frac{1}{\sqrt{3}}\ln\left(\sqrt{3}\,x+\sqrt{5+3x^2}\right) + C}$$

(the argument of the logarithm is always positive, since $\sqrt{5+3x^2} > \sqrt{3}\,|x|$).

(b) Let $u = x^2$, so $du = 2x\,dx$. Then

$$\int \frac{x}{\sqrt{5+3x^4}}\,dx = \frac{1}{2}\int \frac{du}{\sqrt{5+3u^2}} = \frac{1}{2\sqrt{3}}\ln\left(\sqrt{3}\,x^2+\sqrt{5+3x^4}\right) + C,$$

using the antiderivative from (a). Thus

$$\text{(b)} = \boxed{\frac{1}{2\sqrt{3}}\ln\left(\sqrt{3}\,x^2+\sqrt{5+3x^4}\right) + C}$$
