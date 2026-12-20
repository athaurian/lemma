---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q195"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 29
question_label: "4.6 Exercise 29"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q195.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 270)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Figure 8 shows the depth in feet of the water in a river measured at 20-foot intervals across the width of the river. If the river flows at 4 miles per hour, how much water (in cubic feet) flows past the place where these measurements were taken in one day? Use the Parabolic Rule.

## Hint

First compute the cross-sectional area from the depths, then multiply by the distance the water travels in a day.

## Solution

Reading Figure 8, the depths at 20-foot intervals are
$$7,\ 12,\ 18,\ 20,\ 20,\ 17,\ 10 \quad (\text{feet}).$$
With $h = 20$ and the Parabolic Rule (6 intervals),
$$A \approx \frac{20}{3}\left[7 + 10 + 4(12 + 20 + 17) + 2(18 + 20)\right] = \frac{20}{3}(17 + 196 + 76) = \frac{5780}{3} \approx 1926.67 \text{ ft}^2.$$
At $4$ miles per hour the water travels
$$4 \cdot 5280 \cdot 24 = 506\,880 \text{ feet in one day}.$$
So the volume is
$$V \approx \frac{5780}{3} \times 506\,880 = \boxed{976\,588\,800 \text{ ft}^3}.$$
