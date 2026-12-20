---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q053"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 41
question_label: "8.4 Exercise 41"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q053.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 455)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Find the area of the region between the curves $y = (x-8)^{-2/3}$ and $y = 0$ for $0 \le x < 8$.

## Hint

The area is $\int_0^8 (x-8)^{-2/3}dx$, an improper integral at $x=8$.

## Solution

The curve lies above $y=0$ on $[0,8)$, so the area is

$$A = \int_0^8 (x-8)^{-2/3}\,dx = \left[3(x-8)^{1/3}\right]_0^8 = 3\cdot 0 - 3(-8)^{1/3} = 0 - 3(-2) = 6.$$

The region has area $6$.