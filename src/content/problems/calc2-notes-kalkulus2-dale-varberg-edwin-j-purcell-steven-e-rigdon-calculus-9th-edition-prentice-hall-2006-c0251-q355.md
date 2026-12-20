---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q355"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 37
question_label: "5.2 Exercise 37"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q355.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A wedge is cut from a right circular cylinder of radius $r$ (Figure 19). The upper surface of the wedge is in a plane through a diameter of the circular base and makes an angle $\theta$ with the base. Find the volume of the wedge.

## Hint

Take the base in the $xy$-plane and the diameter along the $y$-axis. The upper surface is $z = x\tan\theta$, so the volume is $\tan\theta\iint_{x\ge 0}x\,dA$ over the half disk.

## Solution

The wedge is bounded below by the base disk $x^2+y^2 \le r^2$ and above by the plane $z = x\tan\theta$ (only the half $x \ge 0$ lies under the plane inside the cylinder). Then
$$V = \int_{x\ge 0}\int x\tan\theta\,dA = \tan\theta\int_{-\pi/2}^{\pi/2}\int_{0}^{r}\rho\cos\phi\cdot\rho\,d\rho\,d\phi = \tan\theta\cdot\frac{2r^3}{3} = \boxed{\frac{2r^3\tan\theta}{3}}.$$
