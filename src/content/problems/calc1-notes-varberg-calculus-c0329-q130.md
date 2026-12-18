---
id: "calc1-notes-varberg-calculus-c0329-q130"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 37
question_label: "6.4 Exercise 37"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q130.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 354)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 20
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 354
  - kind: problem
    label: Problem 20
    id: calc1-notes-varberg-calculus-c0329-q113

---

## Problem

Figure 20 shows one arch of a cycloid. Its parametric equations (see Problem 20) are given by
$$
x = a(t - \sin t), \quad y = a(1 - \cos t), \quad 0 \le t \le 2\pi.
$$

(a) Show that the area of the surface generated when this curve is revolved about the $x$-axis is
$$
A = 2\sqrt2\,\pi a^2\int_0^{2\pi}(1 - \cos t)^{3/2}\,dt.
$$

(b) With the help of the half-angle formula $1 - \cos t = 2\sin^2(t/2)$, evaluate $A$.

## Hint

Use $A = 2\pi\int y\,ds$ with $ds = a\sqrt{2(1 - \cos t)}\,dt$.

## Solution

(a) $dx/dt = a(1 - \cos t)$, $dy/dt = a\sin t$, so
$$
ds = a\sqrt{(1-\cos t)^2 + \sin^2 t}\,dt = a\sqrt{2 - 2\cos t}\,dt = a\sqrt2\,(1-\cos t)^{1/2}dt.
$$
Hence
$$
A = 2\pi\int_0^{2\pi} a(1-\cos t)\cdot a\sqrt2\,(1-\cos t)^{1/2}dt
= 2\sqrt2\,\pi a^2\int_0^{2\pi}(1-\cos t)^{3/2}dt.
$$

(b) Since $1 - \cos t = 2\sin^2(t/2)$ and $\sin(t/2) \ge 0$ on $[0,2\pi]$,
$$
(1-\cos t)^{3/2} = 2\sqrt2\,\sin^3\frac t2,
$$
so
$$
A = 2\sqrt2\,\pi a^2\cdot 2\sqrt2\int_0^{2\pi}\sin^3\frac t2\,dt
= 8\pi a^2\cdot 2\int_0^{\pi}\sin^3 u\,du
= 16\pi a^2\cdot\frac43 = \boxed{\frac{64\pi a^2}{3}}.
$$
