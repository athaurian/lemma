---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q177"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex74"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q177.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 450 / book p. 436)"
rubric_files: []
has_diagram: false
---

## Problem

12. (a) Show that the function $f(x, y) = x^3 - 6xy - y^3$ has critical points at $(0, 0)$ and $(-2, 2)$.
(b) Use the Hessian form of the second derivative test to show that $f$ has a relative maximum at $(-2, 2)$ and a saddle point at $(0, 0)$.

## Hint

The Hessian is $\begin{bmatrix} 6x & -6 \\ -6 & -6y \end{bmatrix}$.

## Solution

(a) $f_x = 3x^2 - 6y$ and $f_y = -6x - 3y^2$. From the second equation $x = -y^2/2$, and substituting into the first gives $3y^4/4 - 6y = 0$, so $y = 0$ or $y = 2$. The critical points are $(0,0)$ and $(-2,2)$.

(b) The Hessian is $H(x,y) = \begin{bmatrix} 6x & -6 \\ -6 & -6y \end{bmatrix}$.
- At $(0,0)$: $H = \begin{bmatrix} 0 & -6 \\ -6 & 0 \end{bmatrix}$ with eigenvalues $6, -6$, indefinite, so $(0,0)$ is a saddle point.
- At $(-2,2)$: $H = \begin{bmatrix} -12 & -6 \\ -6 & -12 \end{bmatrix}$ with eigenvalues $-6, -18$, negative definite, so $(-2,2)$ is a relative maximum.
