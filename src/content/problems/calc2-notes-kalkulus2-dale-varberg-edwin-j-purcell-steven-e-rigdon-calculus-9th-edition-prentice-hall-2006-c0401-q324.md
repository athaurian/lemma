---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q324"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 24
question_label: "7.5 Exercise 24"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q324.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{x^6}{(x-2)^2(1-x)^5} \, dx$$

## Hint

Since $(1-x)^5 = -(x-1)^5$, the denominator is $-(x-2)^2(x-1)^5$: give each repeated factor a term for every power.

## Solution

Factor the denominator:

$$\left(x - 2\right)^{2} \left(x - 1\right)^{5}$$

Set up the partial fractions:

$$\frac{x^6}{(x-2)^2(1-x)^5} = \frac{A}{x - 2} + \frac{B}{\left(x - 2\right)^{2}} + \frac{C}{x - 1} + \frac{D}{\left(x - 1\right)^{2}} + \frac{E}{\left(x - 1\right)^{3}} + \frac{F}{\left(x - 1\right)^{4}} + \frac{G}{\left(x - 1\right)^{5}}$$

Multiplying by the denominator and equating coefficients gives:

$$\frac{x^6}{(x-2)^2(1-x)^5} = - \frac{64}{\left(x - 2\right)^{2}} + \frac{128}{x - 2} - \frac{1}{\left(x - 1\right)^{5}} - \frac{129}{x - 1} - \frac{72}{\left(x - 1\right)^{2}} - \frac{30}{\left(x - 1\right)^{3}} - \frac{8}{\left(x - 1\right)^{4}}$$

Because $(1-x)^5 = -(x-1)^5$, the integrand equals $-\frac{x^6}{(x-2)^2(x-1)^5}$, and the decomposition below is written in powers of $x-1$ and $x-2$.

Integrate term by term:

$$\int \frac{x^6}{(x-2)^2(1-x)^5} \, dx = \int \left(- \frac{64}{\left(x - 2\right)^{2}} + \frac{128}{x - 2} - \frac{1}{\left(x - 1\right)^{5}} - \frac{129}{x - 1} - \frac{72}{\left(x - 1\right)^{2}} - \frac{30}{\left(x - 1\right)^{3}} - \frac{8}{\left(x - 1\right)^{4}}\right) dx = \frac{64}{x - 2} + 128\ln\left|x - 2\right| + \frac{1}{4 \left(x - 1\right)^{4}} - 129\ln\left|x - 1\right| + \frac{72}{x - 1} + \frac{15}{\left(x - 1\right)^{2}} + \frac{8}{3 \left(x - 1\right)^{3}} + C$$

$$\boxed{\frac{64}{x - 2} + 128\ln\left|x - 2\right| + \frac{1}{4 \left(x - 1\right)^{4}} - 129\ln\left|x - 1\right| + \frac{72}{x - 1} + \frac{15}{\left(x - 1\right)^{2}} + \frac{8}{3 \left(x - 1\right)^{3}} + C}$$
