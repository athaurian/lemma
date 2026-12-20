---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q128"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.9 - Introduction to Differential Equations"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 35
question_label: "3.9 Exercise 35"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q128.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 218)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

According to Torricelli's Law, the time rate of change of the volume $V$ of water in a draining tank is proportional to the square root of the water's depth. A cylindrical tank of radius $10/\sqrt{\pi}$ centimeters and height 16 centimeters, which was full initially, took 40 seconds to drain.

(a) Write the differential equation for $V$ at time $t$ and the two corresponding conditions.

(b) Solve the differential equation.

(c) Find the volume of water after 10 seconds.

## Hint

The depth is $h = V/(\pi r^2) = V/100$, so $dV/dt = -k\sqrt{V}/10$; separate variables.

## Solution

**(a)** The cross-section is $\pi r^2 = \pi\cdot\frac{100}{\pi} = 100$ cm$^2$, so the depth is $h = V/100$ and Torricelli's Law reads
$$\frac{dV}{dt} = -k\sqrt{h} = -\frac{k}{10}\sqrt{V}, \qquad V(0) = 1600, \quad V(40) = 0.$$

**(b)** Separating: $V^{-1/2}\,dV = -\frac{k}{10}\,dt$, so
$$2\sqrt{V} = -\frac{k}{10}t + C.$$
$V(0) = 1600$ gives $C = 80$; $V(40) = 0$ gives $0 = -4k + 80$, so $k = 20$. Thus
$$2\sqrt{V} = 80 - 2t \quad\Longrightarrow\quad \boxed{V(t) = (40 - t)^2 \text{ cm}^3}.$$

**(c)** $V(10) = 30^2 = \boxed{900 \text{ cm}^3}$ (a water depth of $9$ cm).
