---
id: "calc1-notes-varberg-calculus-c0329-q65"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 38
question_label: "6.2 Exercise 38"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q65.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 341)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 18
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 341

---

## Problem

An open barrel of radius $r$ and height $h$ is initially full of water. It is tilted and water pours out until the water level coincides with a diameter of the base and just touches the rim of the top. Find the volume of water left in the barrel. See Figure 18.

## Hint

Take the base disk $x^2+y^2\le r^2$ at $z=0$ and the base diameter on the $x$-axis. The water surface is then the plane $z = \frac{h}{r}y$, and the depth is $\frac{h}{r}y$ for $y \ge 0$.

## Solution

Place the barrel upright with its base disk $x^2 + y^2 \le r^2$ in the plane $z = 0$ and let the base diameter along which the water surface passes be the $x$-axis. The water surface is a plane through this diameter that just touches the top rim, so it has equation $z = \frac{h}{r}y$ (at $y = r$ its height is $h$).

The water occupies the points with $0 \le z \le \frac{h}{r}y$, which requires $y \ge 0$:
$$
V = \iint_{x^2+y^2\le r^2,\ y \ge 0} \frac{h}{r}y\,dA
= \frac{h}{r}\int_{-r}^{r}\int_0^{\sqrt{r^2-x^2}} y\,dy\,dx
= \frac{h}{r}\int_{-r}^{r} \frac{r^2 - x^2}{2}dx
= \frac{h}{r}\cdot\frac{1}{2}\cdot\frac{4r^3}{3} = \boxed{\frac{2}{3}hr^2}.
$$
So two thirds of $hr^2$ (not of the cylinder volume) is left. As a check, the average depth over the half disk is $\frac{4h}{3\pi}$, giving volume $\frac{\pi r^2}{2}\cdot\frac{4h}{3\pi} = \frac{2hr^2}{3}$.
