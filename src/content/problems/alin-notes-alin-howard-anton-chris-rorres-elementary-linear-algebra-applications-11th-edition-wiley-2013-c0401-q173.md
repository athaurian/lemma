---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q173"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex74"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q173.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 450 / book p. 436)"
rubric_files: []
has_diagram: false
---

## Problem

8. Use the method of Example 2 to find the maximum and minimum values of $x^2 + xy + 2y^2$ subject to the constraint $x^2 + 3y^2 = 16$.

## Hint

Set $x = 4x_1$ and $y = \frac{4}{\sqrt{3}}y_1$.

## Solution

Let $x = 4x_1$ and $y = \frac{4}{\sqrt{3}}y_1$. Then $x^2 + 3y^2 = 16x_1^2 + 16y_1^2 = 16$, so $x_1^2 + y_1^2 = 1$, and
$$x^2 + xy + 2y^2 = 16x_1^2 + \frac{16}{\sqrt{3}}x_1y_1 + \frac{32}{3}y_1^2.$$
The matrix is $A = \begin{bmatrix} 16 & \frac{8}{\sqrt{3}} \\ \frac{8}{\sqrt{3}} & \frac{32}{3} \end{bmatrix}$ with eigenvalues
$$\lambda = \frac{80/3 \pm \sqrt{1024/9}}{2} = \frac{80/3 \pm 32/3}{2},$$
that is, $\lambda = 8$ and $\lambda = 56/3$. Hence the maximum is $\frac{56}{3}$ and the minimum is $8$.
