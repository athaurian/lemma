---
id: "calc2-slides-08-multiple-integrals-q19"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 08-Multiple Integrals"
paper_slug: "calc2-slides-08-multiple-integrals"
question_number: 19
question_label: "Example 3 (Section 13.9)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-08-multiple-integrals-q19.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/08-Multiple Integrals.pdf (p. 61)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
  - "Figure 6 is a vector drawing and is not reproduced; the transformed region is described by the inequalities in the solution."
---

## Problem

Evaluate

$$\iint_R \cos(x-y)\sin(x+y)\,dA,$$

where $R$ is the triangle with vertices $(0,0)$, $(\pi,-\pi)$, and $(\pi,\pi)$.

## Hint

The integrand is a product of functions of $x-y$ and $x+y$. Set $u=x-y$ and $v=x+y$, and transform the region as well.

## Solution

Let $u=x-y$ and $v=x+y$. Solving for $x$ and $y$ gives $x=\frac{1}{2}(u+v)$ and $y=\frac{1}{2}(v-u)$. The region $R$ can be specified as

$$-x\le y\le x, \qquad 0\le x\le\pi.$$

Substituting $u$ and $v$ gives

$$-\frac{1}{2}(u+v)\le \frac{1}{2}(v-u)\le \frac{1}{2}(u+v), \qquad 0\le \frac{1}{2}(u+v)\le \pi,$$

which reduces to

$$u\ge 0,\quad v\ge 0, \qquad 0\le u+v\le 2\pi.$$

This is the region $S$ in the $uv$-plane (see Figure 6). The Jacobian for this transformation is

$$J = \begin{vmatrix}\frac{\partial x}{\partial u} & \frac{\partial x}{\partial v}\\ \frac{\partial y}{\partial u} & \frac{\partial y}{\partial v}\end{vmatrix} = \begin{vmatrix}\frac{1}{2} & \frac{1}{2}\\ -\frac{1}{2} & \frac{1}{2}\end{vmatrix} = \frac{1}{2}.$$

Thus

$$\iint_R \cos(x-y)\sin(x+y)\,dA = \iint_S \cos u\sin v\left|\frac{1}{2}\right|dv\,du = \frac{1}{2}\int_0^{2\pi}\int_0^{2\pi-u}\cos u\sin v\,dv\,du$$

$$= \frac{1}{2}\int_0^{2\pi}\cos u\left(1-\cos(2\pi-u)\right)du = \frac{1}{2}\int_0^{2\pi}\cos u\left(1-\cos u\right)du$$

$$= \frac{1}{2}\int_0^{2\pi}\left(\cos u-\cos^2 u\right)du = \frac{1}{2}\int_0^{2\pi}\left(\cos u-\frac{1+\cos 2u}{2}\right)du$$

$$= \frac{1}{2}\left[\sin u-\frac{1}{2}u-\frac{1}{4}\sin 2u\right]_0^{2\pi} = -\frac{1}{2}\pi.$$
