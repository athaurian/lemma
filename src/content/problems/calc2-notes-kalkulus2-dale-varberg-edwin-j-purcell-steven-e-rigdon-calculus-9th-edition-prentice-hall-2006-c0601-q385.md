---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q385"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps122"
question_number: 42
question_label: "12.2 Exercise 42"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q385.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 637 / book p. 628)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $f(x,y,z) = (xy/z)^{1/2}$, find $f_x(-2,-1,8)$.

## Hint

Rewrite $f = x^{1/2}y^{1/2}z^{-1/2}$. At $(-2,-1,8)$ use $xy = 2$.

## Solution

Differentiating with respect to $x$,

$$f_x = \frac{1}{2}\left(\frac{xy}{z}\right)^{-1/2}\cdot\frac{y}{z}.$$

At $(-2,-1,8)$: $\frac{xy}{z} = \frac{1}{4}$, so $\left(\frac{xy}{z}\right)^{-1/2} = 2$ and $\frac{y}{z} = -\frac{1}{8}$. Hence

$$f_x(-2,-1,8) = \frac{1}{2}\cdot 2\cdot\left(-\frac{1}{8}\right) = -\frac{1}{8}.$$
