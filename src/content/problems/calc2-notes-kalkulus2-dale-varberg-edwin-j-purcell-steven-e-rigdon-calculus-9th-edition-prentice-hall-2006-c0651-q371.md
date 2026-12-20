---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q371"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 371
question_label: "13.3 Exercise 26"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q371.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-32, sketch the indicated solid. Then find its volume by an iterated integration.

26. Solid in the first octant bounded by the surface $z=9-x^{2}-y^{2}$ and the coordinate planes

## Hint

This is one quarter of the solid under the paraboloid $z=9-x^{2}-y^{2}$.

## Solution

The base is the quarter disk $x^{2}+y^{2}\le 9$ in the first quadrant. With polar coordinates $x=r\cos\theta$, $y=r\sin\theta$,
$$V=\int_{0}^{\pi/2}\int_{0}^{3}(9-r^{2})r\,dr\,d\theta=\frac{\pi}{2}\left[\frac{9r^{2}}{2}-\frac{r^{4}}{4}\right]_{0}^{3}=\frac{\pi}{2}\cdot\frac{81}{4}=\frac{81\pi}{8}.$$

This is one quarter of the volume under the whole paraboloid, which is $\pi\int_0^9(9-z)\,dz=\frac{81\pi}{2}$.
