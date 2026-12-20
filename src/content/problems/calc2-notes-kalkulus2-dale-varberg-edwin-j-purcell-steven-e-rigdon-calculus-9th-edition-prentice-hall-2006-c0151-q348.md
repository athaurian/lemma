---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q348
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 52
question_label: '52'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q348.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 186 / book p. 177)
has_diagram: false
---

## Problem

Brass is produced in long rolls of a thin sheet. To monitor the quality, inspectors select at random a piece of the sheet, measure its area, and count the number of surface imperfections on that piece. The area varies from piece to piece. The following table gives data on the area (in square feet) of the selected piece and the number of surface imperfections found on that piece.

| Piece | Area in Square Feet | Number of Surface Imperfections |
| ----- | ------------------- | ------------------------------- |
| 1     | 1.0                 | 3                               |
| 2     | 4.0                 | 12                              |
| 3     | 3.6                 | 9                               |
| 4     | 1.5                 | 5                               |
| 5     | 3.0                 | 8                               |

(a) Make a scatter plot with area on the horizontal axis and number of surface imperfections on the vertical axis.

(b) Does it look like a line through the origin would be a good model for these data? Explain.

(c) Find the equation of the least-squares line through the origin.

(d) Use the result of part (c) to predict how many surface imperfections there would be on a sheet with area 2.0 square feet.

## Hint

For a line $y = bx$ through the origin, minimize $S(b) = \sum (y_i - bx_i)^{2}$, which gives $b = \frac{\sum x_i y_i}{\sum x_i^{2}}$.

## Solution

(a) Plotting the five points $(1,3)$, $(4,12)$, $(3.6,9)$, $(1.5,5)$, $(3,8)$, they lie nearly on a straight line through the origin: the area and the number of imperfections grow together, and zero area should mean zero imperfections.

(b) Yes. The points are nearly proportional, and a line through the origin is natural since a piece of area 0 would have no imperfections.

(c) For $y = bx$,

$$S(b) = \sum_{i=1}^{5}(y_i - bx_i)^{2}, \qquad S'(b) = -2\sum x_i(y_i - bx_i) = 0 \implies b = \frac{\sum x_i y_i}{\sum x_i^{2}}.$$

Now $\sum x_i y_i = 3 + 48 + 32.4 + 7.5 + 24 = 114.9$ and $\sum x_i^{2} = 1 + 16 + 12.96 + 2.25 + 9 = 41.21$, so

$$b = \frac{114.9}{41.21} \approx 2.788,$$

and the least-squares line is

$$\boxed{y \approx 2.788\,x}.$$

(d) At $x = 2.0$ square feet:

$$y \approx 2.788 \cdot 2 = 5.58,$$

so we predict about $\boxed{6}$ surface imperfections (5.6 to one decimal).
