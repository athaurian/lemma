---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q208"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-st"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q208.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 332)"
rubric_files: []
has_diagram: false
---

## Problem

An upright cylindrical tank is 10 feet in diameter and 10 feet high. If water in the tank is 6 feet deep, how much work is done in pumping all the water over the top edge of the tank?

## Hint

Slice the water horizontally, find the weight of each slice, and multiply by the distance it must be lifted to the top edge.

## Solution

Let $y$ be the height above the bottom of the tank, so the water occupies $0 \le y \le 6$ and must rise to $y = 10$. The radius is 5 ft, so a slice of thickness $dy$ has volume $25\pi\, dy$ and weight $62.4\cdot 25\pi\, dy = 1560\pi\, dy$ lb.

Each slice is lifted $10 - y$ ft, so

$$W = \int_0^6 1560\pi(10 - y)\, dy = 1560\pi\left[10y - \frac{y^2}{2}\right]_0^6 = 1560\pi(60 - 18) = 65520\pi \approx 205{,}837 \text{ ft-lb}.$$

$$\boxed{W = 65520\pi \text{ ft-lb} \approx 2.06 \times 10^5 \text{ ft-lb}}$$
