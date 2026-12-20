---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q075"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q075.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 316)"
rubric_files: []
has_diagram: false
---

## Problem

Find the work done in pumping all the oil (density $\delta = 50$ pounds per cubic foot) over the edge of a cylindrical tank that stands on one of its bases. Assume that the radius of the base is 4 feet, the height is 10 feet, and the tank is full of oil.

## Hint

A horizontal slice at height $y$ has volume $16\pi\,dy$ and must be lifted $10-y$ feet to the rim.

## Solution

A slice at height $y$, $0 \le y \le 10$, is a disk of radius 4 and thickness $dy$, with volume $16\pi\,dy$ and weight $50\cdot 16\pi\,dy$. It must be lifted $10-y$ feet to the top edge, so

$$W = \int_0^{10} 800\pi(10-y)\,dy = 800\pi\left[10y-\frac{y^2}{2}\right]_0^{10} = 800\pi(50) = 40{,}000\pi\ \text{ft-lb}.$$

Numerically, $40{,}000\pi \approx 125{,}664$ ft-lb.

\boxed{40{,}000\pi \approx 125{,}664\ \text{ft-lb}}
