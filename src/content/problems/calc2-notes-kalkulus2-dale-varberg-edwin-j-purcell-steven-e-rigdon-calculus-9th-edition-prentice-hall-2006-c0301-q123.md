---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q123"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q123.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 323)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-24, divide the indicated region into rectangular pieces and assume that the moments $M_x$ and $M_y$ of the whole region can be found by adding the corresponding moments of the pieces. (See Problems 19-20.) Use this to find the centroid of each region.

## Hint

Read the figure as a left rectangle plus a large right rectangle with a rectangular hole, then add and subtract moments.

## Solution

The region in the figure consists of the rectangle $[-3,-1]\times[-2,1]$ together with the rectangle $[0,4]\times[-4,3]$ from which the hole $[1,3]\times[-2,1]$ is removed.

The pieces have:

- left rectangle: area $2 \cdot 3 = 6$ and centroid $\left(-2, -\frac{1}{2}\right)$.
- large rectangle: area $4 \cdot 7 = 28$ and centroid $\left(2, -\frac{1}{2}\right)$.
- hole: area $2 \cdot 3 = 6$ and centroid $\left(2, -\frac{1}{2}\right)$.

Adding the first two and subtracting the hole,

$$A = 6 + 28 - 6 = 28,$$

$$M_y = 6(-2) + 28(2) - 6(2) = -12 + 56 - 12 = 32,$$

$$M_x = 6\left(-\frac{1}{2}\right) + 28\left(-\frac{1}{2}\right) - 6\left(-\frac{1}{2}\right) = -3 - 14 + 3 = -14.$$

Therefore

$$\bar{x} = \frac{32}{28} = \frac{8}{7}, \qquad \bar{y} = \frac{-14}{28} = -\frac{1}{2}.$$

$$\boxed{(\bar{x}, \bar{y}) = \left(\frac{8}{7}, -\frac{1}{2}\right)}$$
