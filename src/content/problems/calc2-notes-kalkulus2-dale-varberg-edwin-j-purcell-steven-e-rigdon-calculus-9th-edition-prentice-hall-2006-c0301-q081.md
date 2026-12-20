---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q081"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q081.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 316)"
rubric_files: []
has_diagram: false
---

## Problem

A cable weighing 2 pounds per foot is used to haul a 200-pound load to the top of a shaft that is 500 feet deep. How much work is done?

## Hint

At height $y$ the hanging cable is $500-y$ feet long, so the force is $200+2(500-y)$.

## Solution

Measure $y$ upward from the bottom of the shaft. At height $y$ the hanging length of cable is $500-y$ feet, so the total force is

$$F(y) = 200+2(500-y) = 1200-2y.$$

Therefore

$$W = \int_0^{500}(1200-2y)\,dy = 600{,}000-250{,}000 = 350{,}000\ \text{ft-lb}.$$

\boxed{350{,}000\ \text{ft-lb}}
