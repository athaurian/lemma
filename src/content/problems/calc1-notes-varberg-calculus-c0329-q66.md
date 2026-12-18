---
id: "calc1-notes-varberg-calculus-c0329-q66"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 39
question_label: "6.2 Exercise 39"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q66.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 341)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 19
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 341

---

## Problem

A wedge is cut from a right circular cylinder of radius $r$ (Figure 19). The upper surface of the wedge is in a plane through a diameter of the circular base and makes an angle $\theta$ with the base. Find the volume of the wedge.

## Hint

At distance $y$ from the diameter, the wedge has height $y\tan\theta$; integrate over the half disk.

## Solution

Let the base be $x^2 + y^2 \le r^2$ with the diameter along the $x$-axis. The upper surface is $z = y\tan\theta$, so the wedge is the part with $y \ge 0$, $0 \le z \le y\tan\theta$:
$$
V = \iint_{\text{half disk}} y\tan\theta\,dA
= \tan\theta\int_{-r}^{r}\int_0^{\sqrt{r^2-x^2}} y\,dy\,dx
= \tan\theta\int_{-r}^{r}\frac{r^2 - x^2}{2}dx
= \tan\theta\cdot\frac{2r^3}{3} = \boxed{\frac{2}{3}r^3\tan\theta}.
$$
