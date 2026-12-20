---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q309"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 8
question_label: "14.2 Exercise 8"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q309.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 749)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, evaluate each line integral.

$$\int_C y\,dx + x^2\,dy; \quad C \text{ is the right-angle curve from } (0,-1) \text{ to } (4,-1) \text{ to } (4,3).$$

## Hint

Split $C$ into two straight segments, one horizontal and one vertical, and integrate over each.

## Solution

On the segment from $(0,-1)$ to $(4,-1)$: $y = -1$, $dy = 0$, so
$$\int (-1)\,dx = -4.$$
On the segment from $(4,-1)$ to $(4,3)$: $x = 4$, $dx = 0$, so
$$\int_{-1}^{3} 16\,dy = 64.$$
Adding, $\displaystyle\int_C y\,dx + x^2\,dy = -4 + 64 = 60$.
