---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q122"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q122.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 323)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-24, divide the indicated region into rectangular pieces and assume that the moments $M_x$ and $M_y$ of the whole region can be found by adding the corresponding moments of the pieces. (See Problems 19-20.) Use this to find the centroid of each region.

## Hint

Read the vertices from the figure and split the region into a top rectangle, a left strip, and a right strip.

## Solution

The region in the figure is the union of three rectangles:

- $[-2,2]\times[2,4]$ has area $4 \cdot 2 = 8$ and centroid $(0,3)$.
- $[-2,-1]\times[0,2]$ has area $1 \cdot 2 = 2$ and centroid $\left(-\frac{3}{2}, 1\right)$.
- $[2,4]\times[0,1]$ has area $2 \cdot 1 = 2$ and centroid $\left(3, \frac{1}{2}\right)$.

Adding areas and moments,

$$A = 8 + 2 + 2 = 12, \qquad M_y = 8(0) + 2\left(-\frac{3}{2}\right) + 2(3) = 3, \qquad M_x = 8(3) + 2(1) + 2\left(\frac{1}{2}\right) = 27.$$

Therefore

$$\bar{x} = \frac{3}{12} = \frac{1}{4}, \qquad \bar{y} = \frac{27}{12} = \frac{9}{4}.$$

$$\boxed{(\bar{x}, \bar{y}) = \left(\frac{1}{4}, \frac{9}{4}\right)}$$
