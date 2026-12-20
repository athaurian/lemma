---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q359"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 41
question_label: "5.2 Exercise 41"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Apply Cavalieri's Principle for volumes to the two solids shown in Figure 21. (One is a hemisphere of radius $r$; the other is a cylinder of radius $r$ and height $r$ with a right circular cone of radius $r$ and height $r$ removed.) Assuming that the volume of a right circular cone is $\frac{1}{3}\pi r^2h$, find the volume of a hemisphere of radius $r$.

## Hint

At height $y$ above the base: the hemisphere section has area $\pi(r^2-y^2)$, and the cylinder-minus-cone section is an annulus with outer radius $r$ and inner radius $y$.

## Solution

Measure heights $y$ from the base, $0 \le y \le r$.

Hemisphere: the cross section at height $y$ is a disk of radius $\sqrt{r^2-y^2}$, with area $\pi(r^2-y^2)$.

Cylinder minus cone: the cone removed has its apex at the base center and its base of radius $r$ at the top, so at height $y$ its radius is $y$. The remaining cross section is an annulus with area $\pi r^2-\pi y^2 = \pi(r^2-y^2)$.

The cross sections have equal area at every height, so by Cavalieri's Principle the volumes are equal:
$$V_{\text{hemisphere}} = V_{\text{cylinder}}-V_{\text{cone}} = \pi r^3-\frac{1}{3}\pi r^3 = \boxed{\frac{2}{3}\pi r^3}.$$
