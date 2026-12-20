---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q107"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 7
question_label: "7.3 Exercise 7"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q107.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 408)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-25, perform the indicated integrations.

$$\int \sin^{5} 4x \cos^{2} 4x \, dx$$

## Hint

The power of sine is odd. Reserve $\sin 4x$ and substitute $u = \cos 4x$.

## Solution

Write $\sin^{5}4x = (1-\cos^{2}4x)^{2}\sin 4x$ and put $u = \cos 4x$, $du = -4\sin 4x\,dx$:

$$\int \sin^{5}4x\cos^{2}4x\,dx = -\frac{1}{4}\int (1-u^{2})^{2}u^{2}\,du = -\frac{1}{4}\int (u^{2}-2u^{4}+u^{6})\,du.$$

$$= -\frac{u^{3}}{12}+\frac{u^{5}}{10}-\frac{u^{7}}{28}+C.$$

$$\boxed{\int \sin^{5} 4x \cos^{2} 4x \, dx = -\frac{\cos^{3}4x}{12}+\frac{\cos^{5}4x}{10}-\frac{\cos^{7}4x}{28}+C}$$
