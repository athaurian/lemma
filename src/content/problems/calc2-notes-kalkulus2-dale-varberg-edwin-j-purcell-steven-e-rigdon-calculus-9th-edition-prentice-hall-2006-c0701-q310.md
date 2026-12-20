---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q310"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 9
question_label: "14.2 Exercise 9"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q310.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 749)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, evaluate each line integral.

$$\int_C y^3\,dx + x^3\,dy; \quad C \text{ is the right-angle curve from } (-4,1) \text{ to } (-4,-2) \text{ to } (2,-2).$$

## Hint

Split $C$ into a vertical segment and a horizontal segment and integrate over each.

## Solution

On the segment from $(-4,1)$ to $(-4,-2)$: $x = -4$, $dx = 0$, so
$$\int_{1}^{-2} (-64)\,dy = 192.$$
On the segment from $(-4,-2)$ to $(2,-2)$: $y = -2$, $dy = 0$, so
$$\int_{-4}^{2} (-8)\,dx = -48.$$
Adding, $\displaystyle\int_C y^3\,dx + x^3\,dy = 192 - 48 = 144$.
