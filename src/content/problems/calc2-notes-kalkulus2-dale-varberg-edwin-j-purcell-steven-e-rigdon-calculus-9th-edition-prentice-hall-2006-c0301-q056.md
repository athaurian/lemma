---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q056"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"

source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 310)"
rubric_files: []
has_diagram: false
---

## Problem

If the surface of a cone of slant height $\ell$ and base radius $r$ is cut along a lateral edge and laid flat, it becomes the sector of a circle of radius $\ell$ and central angle $\theta$ (see Figure 19).

(a) Show that $\theta = 2\pi r/\ell$ radians.

(b) Use the formula $\frac{1}{2}\ell^2\theta$ for the area of a sector of radius $\ell$ and central angle $\theta$ to show that the lateral surface area of a cone is $\pi r\ell$.

(c) Use the result of part (b) to obtain the formula $A = 2\pi[(r_1 + r_2)/2]\ell$ for the lateral area of a frustum of a cone with base radii $r_1$ and $r_2$ and slant height $\ell$.

## Hint

The rim of the cone's base becomes the arc of the sector, so match arc length to circumference. For (c), view the frustum as the difference of two cones that share the same sector angle.

## Solution

(a) The base circle of the cone, of circumference $2\pi r$, becomes the arc of the sector, whose length is $\ell\theta$. Hence $\ell\theta = 2\pi r$ and $\theta = \frac{2\pi r}{\ell}$.

(b) The sector area is

$$\frac{1}{2}\ell^2\theta = \frac{1}{2}\ell^2\cdot\frac{2\pi r}{\ell} = \pi r\ell.$$

(c) Extend the frustum to a full cone and view it as the difference of two cones with slant heights $\ell_1$ and $\ell_2$, where $\ell_1 - \ell_2 = \ell$ and $r_1$, $r_2$ are the corresponding base radii. Both cones flatten to sectors with the same angle, so

$$\frac{r_1}{\ell_1} = \frac{r_2}{\ell_2} = k, \qquad \theta = 2\pi k.$$

By part (b), the frustum's lateral area is the difference

$$A = \pi r_1\ell_1 - \pi r_2\ell_2 = \pi k\left(\ell_1^2 - \ell_2^2\right) = \pi k(\ell_1 - \ell_2)(\ell_1 + \ell_2) = \pi k\ell(\ell_1 + \ell_2).$$

Since $\frac{r_1 + r_2}{2} = k\frac{\ell_1 + \ell_2}{2}$, we get

$$A = 2\pi\cdot\frac{r_1 + r_2}{2}\cdot\ell = 2\pi\left[\frac{r_1 + r_2}{2}\right]\ell.$$

This is exactly the average-circumference times the slant height.
