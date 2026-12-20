---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q133"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q133.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

Approximate the centroid of the lamina shown in Figure 22. All measurements are in centimeters, and the horizontal measurements occur 5 centimeters apart.

## Hint

Approximate each horizontal 5-cm strip by a rectangle whose width is the average of the two measured widths at its edges. Add the areas and moments of the strips.

## Solution

From Figure 22 the lamina is 40 cm tall with a straight vertical left edge, and the horizontal widths, read every 5 cm from top to bottom, are

$$5,\ 6.5,\ 8,\ 9,\ 10,\ 10.5,\ 10.5,\ 10,\ 8.$$

Measuring $y$ from the bottom edge, the widths at $y = 0, 5, \ldots, 40$ are $8, 10, 10.5, 10.5, 10, 9, 8, 6.5, 5$. For each strip of height 5 take the average of its two boundary widths:

| Strip | $y$ midpoint | average width $w$ | area $5w$ |
| --- | --- | --- | --- |
| 0-5 | 2.5 | 9 | 45 |
| 5-10 | 7.5 | 10.25 | 51.25 |
| 10-15 | 12.5 | 10.5 | 52.5 |
| 15-20 | 17.5 | 10.25 | 51.25 |
| 20-25 | 22.5 | 9.5 | 47.5 |
| 25-30 | 27.5 | 8.5 | 42.5 |
| 30-35 | 32.5 | 7.25 | 36.25 |
| 35-40 | 37.5 | 5.75 | 28.75 |

The total area is

$$A \approx 5(9 + 10.25 + 10.5 + 10.25 + 9.5 + 8.5 + 7.25 + 5.75) = 5(71) = 355 \text{ cm}^2.$$

The moment about the left edge (each strip's centroid is $w/2$ from it) is

$$M_y \approx 5\sum \frac{w_i^2}{2} = \frac{5}{2}(81 + 105.0625 + 110.25 + 105.0625 + 90.25 + 72.25 + 52.5625 + 33.0625) = \frac{5}{2}(649.5) = 1623.75,$$

and the moment about the bottom edge is

$$M_x \approx 5\sum w_i y_i = 5(9(2.5) + 10.25(7.5) + 10.5(12.5) + 10.25(17.5) + 9.5(22.5) + 8.5(27.5) + 7.25(32.5) + 5.75(37.5)) = 5(1308.75) = 6543.75.$$

Therefore

$$\bar{x} \approx \frac{1623.75}{355} = \frac{1299}{284} \approx 4.574, \qquad \bar{y} \approx \frac{6543.75}{355} = \frac{5235}{284} \approx 18.433.$$

The centroid is about 4.57 cm from the left edge and 18.43 cm above the bottom edge (21.57 cm below the top edge).

$$\boxed{(\bar{x}, \bar{y}) \approx (4.574,\ 18.433) \text{ cm}}$$
