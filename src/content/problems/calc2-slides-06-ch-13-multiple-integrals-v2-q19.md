---
id: "calc2-slides-06-ch-13-multiple-integrals-v2-q19"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-Ch 13 Multiple Integrals"
paper_slug: "calc2-slides-06-ch-13-multiple-integrals-v2"
question_number: 19
question_label: "Example 3 (Section 13.9)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-13-multiple-integrals-v2-q19.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/7. Integral Lipat/06-Ch 13 Multiple Integrals-v2.pdf (pp. 61-63)"
rubric_files: []
references:
  - kind: "theorem"
    label: "Theorem A (Section 13.9)"
    source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/7. Integral Lipat/06-Ch 13 Multiple Integrals-v2.pdf"
    page: 60
    excerpt: 'Suppose $G$ is a one-to-one transformation from $\mathbb{R}^2$ to $\mathbb{R}^2$ which maps the bounded region $S$ in the $uv$-plane onto the bounded region $R$ in the $xy$-plane. If $G$ is of the form $G(u,v)=(x(u,v),y(u,v))$, then $\iint_R f(x,y)\,dx\,dy=\iint_S f(x(u,v),y(u,v))\,|J(u,v)|\,du\,dv$ where $J(u,v)$ is the Jacobian determinant.'
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Evaluate
$$\iint_R\cos(x-y)\sin(x+y)\,dA,$$
where $R$ is the triangle with vertices $(0,0)$, $(\pi,-\pi)$, and $(\pi,\pi)$.

## Hint

Let $u=x-y$ and $v=x+y$. Find the image of the triangle in the $uv$-plane and the Jacobian of the transformation, then integrate.

## Solution

Let $u=x-y$ and $v=x+y$. Solving for $x$ and $y$ gives $x=\frac{1}{2}(u+v)$ and $y=\frac{1}{2}(v-u)$. The region $R$ can be specified as
$$-x\le y\le x,\qquad 0\le x\le\pi.$$
Substituting $u$ and $v$ gives
$$-\frac{1}{2}(u+v)\le\frac{1}{2}(v-u)\le\frac{1}{2}(u+v),\qquad 0\le\frac{1}{2}(u+v)\le\pi,$$
which reduces to
$$u\ge 0,\quad v\ge 0,\qquad 0\le u+v\le 2\pi.$$
This is the region $S$ in the $uv$-plane (see Figure 6). The Jacobian for this transformation is
$$J = \begin{vmatrix}\frac{\partial x}{\partial u} & \frac{\partial x}{\partial v}\\ \frac{\partial y}{\partial u} & \frac{\partial y}{\partial v}\end{vmatrix} = \begin{vmatrix}\frac{1}{2} & \frac{1}{2}\\ -\frac{1}{2} & \frac{1}{2}\end{vmatrix} = \frac{1}{2}.$$
Thus
$$\iint_R\cos(x-y)\sin(x+y)\,dA = \iint_S\cos u\sin v\left|\frac{1}{2}\right|dv\,du = \frac{1}{2}\int_0^{2\pi}\int_0^{2\pi-u}\cos u\sin v\,dv\,du$$
$$= \frac{1}{2}\int_0^{2\pi}\cos u\,(1-\cos(2\pi-u))\,du = \frac{1}{2}\int_0^{2\pi}\cos u\,(1-\cos u)\,du = \frac{1}{2}\int_0^{2\pi}(\cos u-\cos^2 u)\,du$$
$$= \frac{1}{2}\int_0^{2\pi}\left(\cos u-\frac{1+\cos 2u}{2}\right)du = \frac{1}{2}\left[\sin u-\frac{1}{2}u-\frac{1}{4}\sin 2u\right]_0^{2\pi} = -\frac{1}{2}\pi.$$
