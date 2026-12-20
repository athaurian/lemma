---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q357"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 39
question_label: "5.2 Exercise 39"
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

Show that the volume of a general cone (Figure 20) is $\frac{1}{3}Ah$, where $A$ is the area of the base and $h$ is the height. Use this result to give the formula for the volume of

(a) a right circular cone of radius $r$ and height $h$;

(b) a regular tetrahedron with edge length $r$.

## Hint

Cross sections parallel to the base are similar copies, so at distance $z$ from the apex the area is $A\left(\frac{z}{h}\right)^2$.

## Solution

Place the apex at $z = 0$ and the base at $z = h$. A section at height $z$ is similar to the base with linear scale $\frac{z}{h}$, so its area is $A\left(\frac{z}{h}\right)^2$. Then
$$V = \int_{0}^{h}A\left(\frac{z}{h}\right)^2dz = \frac{A}{h^2}\cdot\frac{h^3}{3} = \boxed{\frac{1}{3}Ah}.$$

(a) For a right circular cone, $A = \pi r^2$, so $V = \boxed{\frac{1}{3}\pi r^2h}$.

(b) For a regular tetrahedron of edge $r$: the base is an equilateral triangle of area $\frac{\sqrt3}{4}r^2$, and the height is $\sqrt{r^2-\left(\frac{r}{\sqrt3}\right)^2} = r\sqrt{\frac23}$. Hence
$$V = \frac13\cdot\frac{\sqrt3}{4}r^2\cdot r\sqrt{\frac23} = \boxed{\frac{\sqrt2}{12}r^3}.$$
