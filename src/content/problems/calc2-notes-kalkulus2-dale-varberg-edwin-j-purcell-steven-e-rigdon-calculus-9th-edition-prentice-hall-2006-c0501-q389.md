---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q389"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 68
question_label: "10.3 Exercise 68"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q389.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

Use the results of Problems 65 and 66 to find the distance between the foci and the area of the ellipse $25x^2 + 8xy + y^2 = 1$.

## Hint

Compute $\Delta = 4AC - B^2$ and $A + C$ first, then use Problem 65(c).

## Solution

Here $A = 25$, $B = 8$ and $C = 1$, so

$$\Delta = 4\cdot 25\cdot 1 - 64 = 36, \qquad A + C = 26.$$

**Area.** By Problem 66,

$$\text{area} = \frac{2\pi}{\sqrt{\Delta}} = \frac{2\pi}{6} = \frac{\pi}{3}.$$

**Distance between the foci.** By Problem 65(c), the squares of the semi-axes are the two values

$$\frac{2}{\Delta}\left(A + C \pm \sqrt{(A-C)^2 + B^2}\right) = \frac{1}{18}\left(26 \pm \sqrt{24^2 + 8^2}\right) = \frac{1}{18}\left(26 \pm 8\sqrt{10}\right) = \frac{13 \pm 4\sqrt{10}}{9}.$$

The larger value $\frac{13+4\sqrt{10}}{9}$ is the square of the semi-major axis and the smaller is the square of the semi-minor axis. The distance between the foci is twice the focal distance:

$$2\sqrt{\frac{13+4\sqrt{10}}{9} - \frac{13-4\sqrt{10}}{9}} = 2\sqrt{\frac{8\sqrt{10}}{9}} = \frac{4\sqrt{2\sqrt{10}}}{3} \approx 3.35.$$
