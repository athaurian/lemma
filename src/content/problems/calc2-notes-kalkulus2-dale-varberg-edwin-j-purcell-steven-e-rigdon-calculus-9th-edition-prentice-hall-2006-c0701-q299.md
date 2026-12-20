---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q299"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 30
question_label: "14.1 Exercise 30"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q299.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 744)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The scalar function $\operatorname{div}(\operatorname{grad} f) = \nabla\cdot\nabla f$ (also written $\nabla^2 f$) is called the Laplacian, and a function $f$ satisfying $\nabla^2 f = 0$ is said to be harmonic, concepts important in physics. Show that $\nabla^2 f = f_{xx} + f_{yy} + f_{zz}$. Then find $\nabla^2 f$ for each of the following functions and decide which are harmonic.

(a) $f(x,y,z) = 2x^2 - y^2 - z^2$
(b) $f(x,y,z) = xyz$
(c) $f(x,y,z) = x^3 - 3xy^2 + 3z$
(d) $f(x,y,z) = (x^2 + y^2 + z^2)^{-1/2}$

## Hint

$\nabla^2 f = \operatorname{div}(f_x\mathbf{i} + f_y\mathbf{j} + f_z\mathbf{k}) = f_{xx} + f_{yy} + f_{zz}$. Compute the second partials for each function.

## Solution

By definition, $\nabla\cdot\nabla f = \dfrac{\partial}{\partial x}f_x + \dfrac{\partial}{\partial y}f_y + \dfrac{\partial}{\partial z}f_z = f_{xx} + f_{yy} + f_{zz}$.

(a) $f_{xx} = 4$, $f_{yy} = -2$, $f_{zz} = -2$, so $\nabla^2 f = 0$. Harmonic.

(b) $f_{xx} = f_{yy} = f_{zz} = 0$, so $\nabla^2 f = 0$. Harmonic.

(c) $f_{xx} = 6x$, $f_{yy} = -6x$, $f_{zz} = 0$, so $\nabla^2 f = 0$. Harmonic.

(d) With $r = (x^2+y^2+z^2)^{1/2}$ and $f = r^{-1}$: $f_x = -xr^{-3}$, $f_{xx} = -r^{-3} + 3x^2r^{-5}$, and similarly for $y$ and $z$. Adding,
$$\nabla^2 f = -3r^{-3} + 3(x^2+y^2+z^2)r^{-5} = -3r^{-3} + 3r^2r^{-5} = 0$$
for $(x,y,z) \neq (0,0,0)$. Harmonic away from the origin.
