---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q301"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 32
question_label: "14.1 Exercise 32"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 744)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

By analogy with earlier definitions, define each of the following:

(a) $\lim\limits_{(x,y,z)\to(a,b,c)} \mathbf{F}(x,y,z) = \mathbf{L}$
(b) $\mathbf{F}(x,y,z)$ is continuous at $(a,b,c)$

## Hint

Copy the $\varepsilon$-$\delta$ definition of a limit of a function of three variables, replacing the absolute value by the length of the vector difference.

## Solution

(a) $\lim\limits_{(x,y,z)\to(a,b,c)} \mathbf{F}(x,y,z) = \mathbf{L}$ means: for every $\varepsilon > 0$ there is a $\delta > 0$ such that
$$0 < \sqrt{(x-a)^2+(y-b)^2+(z-c)^2} < \delta \quad\implies\quad \|\mathbf{F}(x,y,z) - \mathbf{L}\| < \varepsilon.$$

(b) $\mathbf{F}$ is continuous at $(a,b,c)$ means $\mathbf{F}$ is defined at $(a,b,c)$ and
$$\lim_{(x,y,z)\to(a,b,c)} \mathbf{F}(x,y,z) = \mathbf{F}(a,b,c).$$
Equivalently, for every $\varepsilon > 0$ there is a $\delta > 0$ such that $\sqrt{(x-a)^2+(y-b)^2+(z-c)^2} < \delta$ implies $\|\mathbf{F}(x,y,z) - \mathbf{F}(a,b,c)\| < \varepsilon$.
