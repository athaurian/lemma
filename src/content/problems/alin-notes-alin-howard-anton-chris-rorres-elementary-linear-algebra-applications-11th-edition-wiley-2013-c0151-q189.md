---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q189"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 53
question_label: "T1"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q189.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

T1. As stated in Exercise 23 above, the distance $d$ in 3-space from a point $P$ to the line $L$ through points $A$ and $B$ is given by the formula

$$d = \frac{\lVert\overrightarrow{AP}\times\overrightarrow{AB}\rVert}{\lVert\overrightarrow{AB}\rVert}$$

Find the distance between the point $P(1, 3, 1)$ and the line through the points $A(2, -3, 4)$ and $B(4, 7, -2)$.

## Hint

Compute $\overrightarrow{AP} = P - A$ and $\overrightarrow{AB} = B - A$, then substitute in the formula.

## Solution

$\overrightarrow{AP} = (-1, 6, -3)$ and $\overrightarrow{AB} = (2, 10, -6)$. Then

$$\overrightarrow{AP}\times\overrightarrow{AB} = (-6, -12, -22),$$

with norm $\sqrt{36 + 144 + 484} = \sqrt{664}$, while $\lVert\overrightarrow{AB}\rVert = \sqrt{4 + 100 + 36} = \sqrt{140}$. Hence

$$d = \sqrt{\frac{664}{140}} = \sqrt{\frac{166}{35}} \approx 2.18.$$
