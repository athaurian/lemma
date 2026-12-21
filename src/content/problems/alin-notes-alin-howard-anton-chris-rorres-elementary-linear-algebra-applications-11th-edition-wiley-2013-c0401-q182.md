---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q182"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex74"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q182.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 450 / book p. 436)"
rubric_files: []
has_diagram: false
---

## Problem

17. A rectangle whose center is at the origin and whose sides are parallel to the coordinate axes is to be inscribed in the ellipse $x^2 + 25y^2 = 25$. Use the method of Example 2 to find nonnegative values of $x$ and $y$ that produce the inscribed rectangle with maximum area.

## Hint

The area is $4xy$. Set $x = 5x_1$ and $y = y_1$ so that the constraint becomes $x_1^2 + y_1^2 = 1$.

## Solution

The vertices of the rectangle are $(\pm x, \pm y)$, so its area is $4xy$. With $x = 5x_1$ and $y = y_1$ the constraint $x^2 + 25y^2 = 25$ becomes $x_1^2 + y_1^2 = 1$, and the area is $20x_1y_1$. The matrix $\begin{bmatrix} 0 & 10 \\ 10 & 0 \end{bmatrix}$ has eigenvalues $\pm 10$, so the maximum area is $10$, attained at $x_1 = y_1 = 1/\sqrt{2}$. Hence
$$x = \frac{5}{\sqrt{2}}, \qquad y = \frac{1}{\sqrt{2}}.$$
