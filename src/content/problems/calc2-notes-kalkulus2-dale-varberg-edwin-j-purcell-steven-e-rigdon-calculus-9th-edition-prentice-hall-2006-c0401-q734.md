---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q734"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 34
question_label: "8.1 Exercise 34"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q734.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 437)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Use a CAS to evaluate the limits in Problems 34-37.

$$\lim_{x\to 0}\frac{\cos x-1+x^2/2}{x^4}$$

## Hint

The form is $0/0$ repeatedly. Either use a CAS or expand $\cos x$ around $0$.

## Solution

With $\cos x=1-\frac{x^2}{2}+\frac{x^4}{24}-\cdots$,

$$\cos x-1+\frac{x^2}{2}=\frac{x^4}{24}+O(x^6),$$

so

$$\lim_{x\to 0}\frac{\cos x-1+x^2/2}{x^4}=\frac{1}{24},$$

which is also what a CAS returns.

$$\boxed{\frac{1}{24}}$$