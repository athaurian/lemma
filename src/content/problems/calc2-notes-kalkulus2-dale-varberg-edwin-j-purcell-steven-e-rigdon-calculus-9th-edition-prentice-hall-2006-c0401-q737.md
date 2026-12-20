---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q737"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 37
question_label: "8.1 Exercise 37"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q737.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 437)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Use a CAS to evaluate the limits in Problems 34-37.

$$\lim_{x\to 0}\frac{\tan x-x}{\arcsin x-x}$$

## Hint

The form is $0/0$. Use the series $\tan x=x+\frac{x^3}{3}+\cdots$ and $\arcsin x=x+\frac{x^3}{6}+\cdots$, or apply l'Hôpital's Rule repeatedly.

## Solution

Using the expansions

$$\tan x=x+\frac{x^3}{3}+O(x^5),\qquad \arcsin x=x+\frac{x^3}{6}+O(x^5),$$

we get

$$\lim_{x\to 0}\frac{\tan x-x}{\arcsin x-x}=\lim_{x\to 0}\frac{\frac{x^3}{3}+O(x^5)}{\frac{x^3}{6}+O(x^5)}=\frac{1/3}{1/6}=2.$$

A CAS returns the same value.

$$\boxed{2}$$