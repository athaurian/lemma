---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q172"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex74"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q172.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 450 / book p. 436)"
rubric_files: []
has_diagram: false
---

## Problem

7. Use the method of Example 2 to find the maximum and minimum values of $xy$ subject to the constraint $4x^2 + 8y^2 = 16$.

## Hint

Set $x = 2x_1$ and $y = \sqrt{2}y_1$ to turn the constraint into $x_1^2 + y_1^2 = 1$.

## Solution

Let $x = 2x_1$ and $y = \sqrt{2}y_1$. Then $4x^2 + 8y^2 = 16x_1^2 + 16y_1^2 = 16$, so $x_1^2 + y_1^2 = 1$, and
$$xy = 2\sqrt{2}\,x_1y_1.$$
The matrix of $x_1y_1$ is $\begin{bmatrix} 0 & \frac{1}{2} \\ \frac{1}{2} & 0 \end{bmatrix}$ with eigenvalues $\pm\frac{1}{2}$. Hence $x_1y_1$ has maximum $1/2$ and minimum $-1/2$, so $xy$ has maximum
$$2\sqrt{2}\cdot\frac{1}{2} = \sqrt{2}$$
and minimum $-\sqrt{2}$.
