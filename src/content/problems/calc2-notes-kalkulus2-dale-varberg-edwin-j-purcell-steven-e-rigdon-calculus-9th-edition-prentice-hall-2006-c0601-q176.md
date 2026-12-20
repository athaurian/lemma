---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q176"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps119"
question_number: 39
question_label: "11.9 Exercise 39"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 622 / book p. 613)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $(a,\theta_1,\phi_1)$ and $(a,\theta_2,\phi_2)$ be two points on the sphere $\rho = a$. Show (using Problem 38) that the great-circle distance between these points is $a\gamma$, where $0 \le \gamma \le \pi$ and

$$\cos\gamma = \cos(\theta_1-\theta_2)\sin\phi_1\sin\phi_2 + \cos\phi_1\cos\phi_2.$$

## Hint

Set $\rho_1 = \rho_2 = a$ in Problem 38. The chord is $2a\sin(\gamma/2)$ and the arc is $a\gamma$.

## Solution

Setting $\rho_1 = \rho_2 = a$ in Problem 38 gives

$$d = a\sqrt{2-2\cos\gamma} = 2a\sin\frac{\gamma}{2}, \qquad \cos\gamma = \cos(\theta_1-\theta_2)\sin\phi_1\sin\phi_2 + \cos\phi_1\cos\phi_2,$$

where $\gamma \in [0,\pi]$ is the angle between the two position vectors, since $\cos\gamma = \mathbf{u}_1\cdot\mathbf{u}_2$. The great-circle distance is the arc of the meridian of radius $a$ spanned by this central angle, that is $a\gamma$.
