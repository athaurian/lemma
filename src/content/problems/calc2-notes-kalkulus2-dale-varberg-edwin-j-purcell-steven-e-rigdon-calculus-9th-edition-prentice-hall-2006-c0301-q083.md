---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q083"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q083.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 316)"
rubric_files: []
has_diagram: false
---

## Problem

A space capsule weighing 5000 pounds is propelled to an altitude of 200 miles above the surface of the earth. How much work is done against the force of gravity? Assume that the earth is a sphere of radius 4000 miles and that the force of gravity is $f(x) = -k/x^2$, where $x$ is the distance from the center of the earth to the capsule (the inverse-square law). Thus, the lifting force required is $k/x^2$, and this equals 5000 when $x = 4000$.

## Hint

Find $k$ from the condition at the surface and integrate $k/x^2$ from $x = 4000$ to $x = 4200$.

## Solution

At the surface, $k/4000^2 = 5000$, so $k = 5000(4000)^2 = 8\times 10^{10}$. The work against gravity is

$$W = \int_{4000}^{4200}\frac{k}{x^2}\,dx = k\left[-\frac{1}{x}\right]_{4000}^{4200} = k\left(\frac{1}{4000}-\frac{1}{4200}\right).$$

Since $\frac{1}{4000}-\frac{1}{4200} = \frac{200}{16{,}800{,}000}$,

$$W = 8\times 10^{10}\cdot\frac{200}{16{,}800{,}000} = \frac{20{,}000{,}000}{21} \approx 952{,}381\ \text{mi-lb}.$$

In foot-pounds, $W = \frac{20{,}000{,}000}{21}(5280) \approx 5.03\times 10^9$ ft-lb.

\boxed{\frac{20{,}000{,}000}{21}\ \text{mi-lb} \approx 952{,}381\ \text{mi-lb}}
