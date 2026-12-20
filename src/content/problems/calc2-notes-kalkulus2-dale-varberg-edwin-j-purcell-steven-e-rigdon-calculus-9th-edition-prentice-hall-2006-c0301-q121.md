---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q121"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q121.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 323)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-24, divide the indicated region into rectangular pieces and assume that the moments $M_x$ and $M_y$ of the whole region can be found by adding the corresponding moments of the pieces. (See Problems 19-20.) Use this to find the centroid of each region.

## Hint

Read the vertices from the figure and split the region into three rectangles, then add their areas and moments.

## Solution

The region in the figure is the union of three rectangles:

- $[-3,1]\times[-1,4]$ has area $4 \cdot 5 = 16$ and centroid $\left(-1, \frac{3}{2}\right)$.
- $[-3,-2]\times[-3,-1]$ has area $1 \cdot 2 = 2$ and centroid $\left(-\frac{5}{2}, -2\right)$.
- $[0,1]\times[-2,-1]$ has area $1$ and centroid $\left(\frac{1}{2}, -\frac{3}{2}\right)$.

Adding areas and moments,

$$A = 16 + 2 + 1 = 19,$$

$$M_y = 16(-1) + 2\left(-\frac{5}{2}\right) + 1\left(\frac{1}{2}\right) = -16 - 5 + \frac{1}{2} = -\frac{41}{2},$$

$$M_x = 16\left(\frac{3}{2}\right) + 2(-2) + 1\left(-\frac{3}{2}\right) = 24 - 4 - \frac{3}{2} = \frac{37}{2}.$$

Therefore

$$\bar{x} = \frac{-41/2}{19} = -\frac{41}{38}, \qquad \bar{y} = \frac{37/2}{19} = \frac{37}{38}.$$

$$\boxed{(\bar{x}, \bar{y}) = \left(-\frac{41}{38}, \frac{37}{38}\right)}$$
