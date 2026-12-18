---
id: "calc1-notes-varberg-calculus-c0329-q70"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 43
question_label: "6.2 Exercise 43"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q70.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 341)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 21
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 341

---

## Problem

Apply Cavalieri's Principle for volumes to the two solids shown in Figure 21. (One is a hemisphere of radius $r$; the other is a cylinder of radius $r$ and height $r$ with a right circular cone of radius $r$ and height $r$ removed.) Assuming that the volume of a right circular cone is $\frac{1}{3}\pi r^2 h$, find the volume of a hemisphere of radius $r$.

## Hint

At height $y$ above the base, the hemisphere has area $\pi(r^2 - y^2)$, and so does the cylinder-minus-cone.

## Solution

Slice both solids with a plane at height $y$ ($0 \le y \le r$) above the base:
- hemisphere: a disk of radius $\sqrt{r^2 - y^2}$, area $\pi(r^2 - y^2)$;
- cylinder minus cone (cone with vertex at the base center and apex up): outer radius $r$, inner radius $y$, area $\pi r^2 - \pi y^2 = \pi(r^2 - y^2)$.

The areas are equal at every height, so by Cavalieri's Principle the volumes are equal:
$$V_{\text{hemisphere}} = \pi r^2\cdot r - \frac13\pi r^2\cdot r = \boxed{\frac{2}{3}\pi r^3}.$$
