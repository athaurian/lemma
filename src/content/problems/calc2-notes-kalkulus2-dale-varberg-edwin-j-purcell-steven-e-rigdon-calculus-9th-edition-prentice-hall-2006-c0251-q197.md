---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q197"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 31
question_label: "4.6 Exercise 31"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q197.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 270)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Every 12 minutes between 4:00 PM and 6:00 PM, the rate (in gallons per minute) at which water flowed out of a town's water tank was measured. The results are shown in the table below. How much water was used in this 2-hour span?

| Time | 4:00 | 4:12 | 4:24 | 4:36 | 4:48 | 5:00 |
| --- | --- | --- | --- | --- | --- | --- |
| Flow (gal/min) | 65 | 71 | 68 | 78 | 105 | 111 |

| Time | 5:12 | 5:24 | 5:36 | 5:48 | 6:00 |
| --- | --- | --- | --- | --- | --- |
| Flow (gal/min) | 108 | 144 | 160 | 152 | 148 |

## Hint

Water used is the integral of the flow rate. With $h = 12$ minutes the Trapezoidal Rule gives gallons directly.

## Solution

Water used is $\int r\,dt$. With $h = 12$ minutes and the Trapezoidal Rule over the 10 subintervals,
$$W \approx 12\left[\frac{65+148}{2} + 71 + 68 + 78 + 105 + 111 + 108 + 144 + 160 + 152\right] = 12(106.5 + 997) = \boxed{13\,242 \text{ gallons}}.$$
