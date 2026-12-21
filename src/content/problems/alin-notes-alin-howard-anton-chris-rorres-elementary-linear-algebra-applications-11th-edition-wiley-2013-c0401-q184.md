---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q184"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex74"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 450 / book p. 436)"
rubric_files: []
has_diagram: false
---

## Problem

19. (a) Show that the functions
$$f(x, y) = x^4 + y^4 \quad \text{and} \quad g(x, y) = x^4 - y^4$$
have a critical point at $(0, 0)$ but the second derivative test is inconclusive at that point.
(b) Give a reasonable argument to show that $f$ has a relative minimum at $(0, 0)$ and $g$ has a saddle point at $(0, 0)$.

## Hint

The gradient vanishes at the origin and the Hessian is the zero matrix there. For (b) examine values along the axes.

## Solution

(a) Both functions have first partials vanishing at $(0,0)$: $f_x = 4x^3$, $f_y = 4y^3$, and $g_x = 4x^3$, $g_y = -4y^3$. Their Hessians are
$$H_f = \begin{bmatrix} 12x^2 & 0 \\ 0 & 12y^2 \end{bmatrix}, \qquad H_g = \begin{bmatrix} 12x^2 & 0 \\ 0 & -12y^2 \end{bmatrix},$$
and both equal the zero matrix at $(0,0)$. A zero Hessian is neither positive definite, negative definite, nor indefinite, so the second derivative test is inconclusive.

(b) $f(x,y) = x^4 + y^4 \ge 0 = f(0,0)$ for all $(x,y)$, so $f$ has a relative (indeed global) minimum at $(0,0)$. For $g$, $g(x,0) = x^4 > 0$ for $x \neq 0$ while $g(0,y) = -y^4 < 0$ for $y \neq 0$. Every circle centered at the origin contains points where $g > 0$ and points where $g < 0$, so $(0,0)$ is a saddle point.
