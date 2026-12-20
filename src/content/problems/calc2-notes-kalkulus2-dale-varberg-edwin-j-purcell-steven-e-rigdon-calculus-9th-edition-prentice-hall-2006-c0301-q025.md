---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q025"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.3, Problem Set 5.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps53"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q025.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 303)"
rubric_files: []
has_diagram: false
---

## Problem

Consider a region of area $S$ on the surface of a sphere of radius $r$. Find the volume of the solid that results when each point of this region is connected to the center of the sphere by a line segment (Figure 11). Hint: Use the method of spherical shells mentioned in Problem 24.

## Hint

At radius $x$ the intersection of the solid with the sphere of radius $x$ is a scaled copy of the given region, and areas scale by $(x/r)^2$. Slice the solid into shells.

## Solution

The region subtends the solid angle $\Omega = S/r^2$. At radius $x$, with $0 \le x \le r$, the intersection of the solid with the sphere of radius $x$ is the radial projection of the region, so its area is
$$A(x) = \Omega x^2 = \frac{S}{r^2}x^2.$$

A thin shell between radii $x$ and $x + \Delta x$ has volume approximately $A(x)\,\Delta x$, so
$$V = \int_{0}^{r}\frac{S}{r^2}x^2\,dx = \frac{S}{r^2} \cdot \frac{r^3}{3} = \frac{Sr}{3}.$$

The volume is $\boxed{\frac{Sr}{3}}$. For the whole sphere, $S = 4\pi r^2$, and the formula gives $\frac{4\pi r^3}{3}$ as expected.
