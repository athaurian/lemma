---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q176"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex74"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q176.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 450 / book p. 436)"
rubric_files: []
has_diagram: false
---

## Problem

11. (a) Show that the function $f(x, y) = 4xy - x^4 - y^4$ has critical points at $(0, 0)$, $(1, 1)$, and $(-1, -1)$.
(b) Use the Hessian form of the second derivative test to show that $f$ has relative maxima at $(1, 1)$ and $(-1, -1)$ and a saddle point at $(0, 0)$.

## Hint

The Hessian is $\begin{bmatrix} -12x^2 & 4 \\ 4 & -12y^2 \end{bmatrix}$.

## Solution

(a) $f_x = 4y - 4x^3$ and $f_y = 4x - 4y^3$. Setting both to zero gives $y = x^3$ and $x = y^3$, so $x = x^9$, that is, $x = 0$ or $x^3 = \pm 1$... more simply $x = x^9$ gives $x \in \{0, 1, -1\}$. The critical points are $(0,0)$, $(1,1)$ and $(-1,-1)$.

(b) The Hessian is $H(x,y) = \begin{bmatrix} -12x^2 & 4 \\ 4 & -12y^2 \end{bmatrix}$.
- At $(0,0)$: $H = \begin{bmatrix} 0 & 4 \\ 4 & 0 \end{bmatrix}$ with eigenvalues $4, -4$, indefinite, so $(0,0)$ is a saddle point.
- At $(1,1)$: $H = \begin{bmatrix} -12 & 4 \\ 4 & -12 \end{bmatrix}$ with eigenvalues $-8, -16$, negative definite, so $(1,1)$ is a relative maximum.
- At $(-1,-1)$: the same Hessian as at $(1,1)$, so $(-1,-1)$ is also a relative maximum.
