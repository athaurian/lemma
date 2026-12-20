---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q402"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps123"
question_number: 13
question_label: "12.3 Exercise 13"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q402.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 643 / book p. 634)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, find the indicated limit or state that it does not exist.

$$\lim_{(x,y)\to(0,0)}\frac{x^{7/3}}{x^2+y^2}$$

## Hint

Bound by $|x|^{7/3}/x^2 = |x|^{1/3}$.

## Solution

Since $x^2+y^2 \ge x^2$,

$$\left|\frac{x^{7/3}}{x^2+y^2}\right| \le \frac{|x|^{7/3}}{x^2} = |x|^{1/3} \to 0.$$

So the limit is $0$.
