---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q356"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 38
question_label: "5.2 Exercise 38"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q356.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(The Water Clock) A water tank is obtained by revolving the curve $y = kx^4$, $k > 0$, about the $y$-axis.

(a) Find $V(y)$, the volume of water in the tank as a function of its depth $y$.

(b) Water drains through a small hole according to Torricelli's Law $\left(dV/dt = -m\sqrt{y}\right)$. Show that the water level falls at a constant rate.

## Hint

From $y = kx^4$, $x^2 = \frac{\sqrt y}{\sqrt k}$. Integrate $\pi x^2$ from $0$ to $y$, then differentiate implicitly in (b).

## Solution

(a) $x^2 = \frac{y^{1/2}}{\sqrt k}$, so
$$V(y) = \pi\int_{0}^{y}x^2\,dy' = \frac{\pi}{\sqrt k}\int_{0}^{y}y'^{1/2}\,dy' = \boxed{\frac{2\pi y^{3/2}}{3\sqrt k}}.$$

(b) From (a), $\frac{dV}{dy} = \frac{\pi\sqrt y}{\sqrt k}$. By the chain rule and Torricelli's Law,
$$\frac{dy}{dt} = \frac{dV/dt}{dV/dy} = \frac{-m\sqrt y}{\pi\sqrt y/\sqrt k} = -\frac{m\sqrt k}{\pi},$$
which is a constant independent of $y$. So the water level falls at the constant rate $\frac{m\sqrt k}{\pi}$.
