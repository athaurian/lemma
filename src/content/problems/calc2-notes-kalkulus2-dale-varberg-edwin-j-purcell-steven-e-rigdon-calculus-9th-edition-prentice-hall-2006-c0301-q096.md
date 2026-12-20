---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q096"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q096.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 317)"
rubric_files: []
has_diagram: false
---

## Problem

Find the total force exerted by the fluid against the lateral surface of a right circular cylinder of height 6 feet, which stands on its circular base of radius 5 feet, if it is filled with oil ($\delta = 50$ pounds per cubic foot).

## Hint

At depth $y$ the pressure is $50y$, and a strip of height $dy$ around the cylinder has area $2\pi(5)\,dy$.

## Solution

A horizontal strip of the lateral surface at depth $y$, $0 \le y \le 6$, has area $10\pi\,dy$ and pressure $50y$, so

$$F = \int_0^6 50y\cdot 10\pi\,dy = 500\pi\left[\frac{y^2}{2}\right]_0^6 = 500\pi(18) = 9000\pi \approx 28{,}274\ \text{lb}.$$

\boxed{9000\pi \approx 28{,}274\ \text{lb}}
