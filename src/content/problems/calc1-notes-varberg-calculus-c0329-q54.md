---
id: "calc1-notes-varberg-calculus-c0329-q54"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 27
question_label: "6.2 Exercise 27"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q54.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 340)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 15
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 340

---

## Problem

Find the volume of one octant (one-eighth) of the solid region common to two right circular cylinders of radius $1$ whose axes intersect at right angles. Hint: Horizontal cross sections are squares. See Figure 15.

## Hint

At height $z$ the square cross section has side $2\sqrt{1 - z^2}$; integrate for $0 \le z \le 1$.

## Solution

Let the axes be the $x$- and $y$-axes, so the solid is $x^2 + z^2 \le 1$, $y^2 + z^2 \le 1$. At height $z$, both constraints give $|x| \le \sqrt{1 - z^2}$ and $|y| \le \sqrt{1 - z^2}$, a square of side $2\sqrt{1 - z^2}$ and area $4(1 - z^2)$.

The whole solid has volume
$$\int_{-1}^{1} 4(1 - z^2)\,dz = 4\left[z - \frac{z^3}{3}\right]_{-1}^{1} = 4\cdot\frac{4}{3} = \frac{16}{3},$$
and one octant (one quadrant in $x,y$, and $z \ge 0$) is one eighth of that:
$$V_{\text{octant}} = \frac{1}{8}\cdot\frac{16}{3} = \boxed{\frac{2}{3}}.$$
