---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q289"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 20
question_label: "14.1 Exercise 20"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 743)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Assuming that the required partial derivatives exist and are continuous, show that

(a) $\operatorname{div}(\operatorname{curl} \mathbf{F}) = 0$;
(b) $\operatorname{curl}(\operatorname{grad} f) = \mathbf{0}$;
(c) $\operatorname{div}(f\mathbf{F}) = (f)(\operatorname{div} \mathbf{F}) + (\operatorname{grad} f)\cdot\mathbf{F}$;
(d) $\operatorname{curl}(f\mathbf{F}) = (f)(\operatorname{curl} \mathbf{F}) + (\operatorname{grad} f)\times\mathbf{F}$.

## Hint

Write $\mathbf{F} = M\mathbf{i} + N\mathbf{j} + P\mathbf{k}$ and expand each side in components. Mixed partial derivatives agree by continuity.

## Solution

Write $\mathbf{F} = M\mathbf{i} + N\mathbf{j} + P\mathbf{k}$ and let subscripts denote partial derivatives.

(a) $\operatorname{curl}\mathbf{F} = (P_y - N_z)\mathbf{i} + (M_z - P_x)\mathbf{j} + (N_x - M_y)\mathbf{k}$, so
$$\operatorname{div}(\operatorname{curl}\mathbf{F}) = (P_{yx} - N_{zx}) + (M_{zy} - P_{xy}) + (N_{xz} - M_{yz}).$$
Since $P_{yx} = P_{xy}$, $N_{zx} = N_{xz}$, and $M_{zy} = M_{yz}$, every term cancels and the sum is $0$.

(b) $\operatorname{grad} f = f_x\mathbf{i} + f_y\mathbf{j} + f_z\mathbf{k}$, and
$$\operatorname{curl}(\operatorname{grad} f) = (f_{zy} - f_{yz})\mathbf{i} + (f_{xz} - f_{zx})\mathbf{j} + (f_{yx} - f_{xy})\mathbf{k} = \mathbf{0}$$
by equality of mixed partials.

(c) The $x$-component of $f\mathbf{F}$ is $fM$, so
$$\operatorname{div}(f\mathbf{F}) = (fM)_x + (fN)_y + (fP)_z = f(M_x + N_y + P_z) + (f_x M + f_y N + f_z P).$$
The first bracket is $\operatorname{div}\mathbf{F}$ and the second is $(\operatorname{grad} f)\cdot\mathbf{F}$.

(d) The $x$-component of $\operatorname{curl}(f\mathbf{F})$ is
$$\frac{\partial}{\partial y}(fP) - \frac{\partial}{\partial z}(fN) = f(P_y - N_z) + (f_y P - f_z N).$$
The first term is the $x$-component of $f\operatorname{curl}\mathbf{F}$. For the second, the $x$-component of $(\operatorname{grad} f)\times\mathbf{F}$ is $f_y P - f_z N$. The $y$- and $z$-components follow the same pattern, which gives the identity.
