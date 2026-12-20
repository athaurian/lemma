---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q080"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q080.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 316)"
rubric_files: []
has_diagram: false
---

## Problem

One cubic foot of gas under a pressure of 80 pounds per square inch expands adiabatically to 4 cubic feet according to the law $pv^{1.4} = c$. Find the work done by the gas.

## Hint

Convert the pressure to pounds per square foot, find $c$ from the initial state, and integrate from 1 to 4 cubic feet.

## Solution

The initial pressure is $80\cdot 144 = 11{,}520$ lb/ft², so $c = 11{,}520(1)^{7/5} = 11{,}520$. The work done by the gas in expanding from 1 to 4 cubic feet is

$$W = \int_1^4 11{,}520\,v^{-7/5}dv = 11{,}520\left[-\frac{5}{2}v^{-2/5}\right]_1^4 = 28{,}800\left(1-4^{-2/5}\right).$$

Since $4^{-2/5} = 2^{-4/5}$,

$$W = 28{,}800\left(1-2^{-4/5}\right) \approx 12{,}259\ \text{ft-lb}.$$

\boxed{28{,}800\left(1-2^{-4/5}\right) \approx 12{,}259\ \text{ft-lb}}
