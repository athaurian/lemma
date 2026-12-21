---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.10 (Equilibrium Temperature Distributions)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex1010"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 625 / book p. 611)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 1"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q24"
  - kind: theorem
    label: "Theorem 10.10.1"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 604
    excerpt: "Let a plate be in thermal equilibrium and let $P$ be a point inside the plate. Then if $C$ is any circle with center at $P$ that is completely contained in the plate, the temperature at $P$ is the average value of the temperature on the circle (Figure 10.10.2)."
has_diagram: false
---

## Problem

Use Theorem 10.10.1 to find the exact equilibrium temperature at the center of the disk in Exercise 1.

## Hint

The mean-value property says the center temperature equals the average of the temperature on any circle centered there.

## Solution

By Theorem 10.10.1, the equilibrium temperature at the center of the disk is the average of the temperature on any circle centered at the center and contained in the disk. Take a circle of radius slightly less than the radius of the disk. Half of its circumference lies in the left half of the disk, where the boundary temperature is $0^\circ$, and half lies in the right half, where it is $1^\circ$. The average is therefore
$$\frac{1}{2}\cdot 0^\circ + \frac{1}{2}\cdot 1^\circ = \frac{1}{2}^\circ = 0.5^\circ.$$
The exact temperature at the center is $1/2$. As a consistency check, the four approximate mesh temperatures of Exercise 1 average to $\frac14(1/4 + 3/4 + 1/4 + 3/4) = 1/2$.
