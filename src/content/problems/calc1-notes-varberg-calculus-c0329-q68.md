---
id: "calc1-notes-varberg-calculus-c0329-q68"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 41
question_label: "6.2 Exercise 41"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q68.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 341)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 20
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 341

---

## Problem

Show that the volume of a general cone (Figure 20) is $\frac{1}{3}Ah$, where $A$ is the area of the base and $h$ is the height. Use this result to give the formula for the volume of

(a) a right circular cone of radius $r$ and height $h$;

(b) a regular tetrahedron with edge length $r$.

## Hint

Cross sections parallel to the base are scaled copies with factor $(h - x)/h$, so their area is $A\left(\frac{h-x}{h}\right)^2$.

## Solution

Measure $x$ from the apex. The cross section at distance $x$ from the apex is a scaled copy of the base with factor $x/h$, hence area $A\frac{x^2}{h^2}$. Then
$$V = \int_0^h A\frac{x^2}{h^2}\,dx = \frac{A}{h^2}\left[\frac{x^3}{3}\right]_0^h = \frac{1}{3}Ah.$$

(a) $A = \pi r^2$, so $V = \boxed{\frac{1}{3}\pi r^2 h}$.

(b) A regular tetrahedron of edge $r$ has base area $A = \frac{\sqrt3}{4}r^2$ and height $h = r\sqrt{\frac23}$. Hence
$$V = \frac13\cdot\frac{\sqrt3}{4}r^2\cdot r\sqrt{\frac23} = \frac{r^3}{12}\sqrt{2} = \boxed{\frac{\sqrt2}{12}r^3}.$$
