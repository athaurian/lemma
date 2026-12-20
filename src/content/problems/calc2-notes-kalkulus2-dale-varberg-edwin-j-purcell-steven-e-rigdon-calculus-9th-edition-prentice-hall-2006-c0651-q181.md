---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q181"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 181
question_label: "12.9 Exercise 27"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q181.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
has_diagram: false
---

## Problem

27. Consider the Cobb-Douglas production model for a manufacturing process depending on three inputs $x$, $y$, and $z$ with unit costs $a$, $b$, and $c$, respectively, given by
$$P=kx^{\alpha}y^{\beta}z^{\gamma},\quad \alpha>0,\ \beta>0,\ \gamma>0,\ \alpha+\beta+\gamma=1$$
subject to the cost constraint $ax+by+cz=d$. Determine $x$, $y$, and $z$ to maximize the production $P$.

## Hint

Apply Lagrange multipliers to $\ln P$ instead of $P$, since $\ln$ is increasing. This gives $\frac{\alpha}{x}=\mu a$, and summing the three equations recovers $d$ from the constraint.

## Solution

Maximize $\ln P=\ln k+\alpha\ln x+\beta\ln y+\gamma\ln z$ subject to $ax+by+cz=d$. Lagrange's equations:
$$\frac{\alpha}{x}=\mu a,\qquad \frac{\beta}{y}=\mu b,\qquad \frac{\gamma}{z}=\mu c.$$
So
$$x=\frac{\alpha}{\mu a},\qquad y=\frac{\beta}{\mu b},\qquad z=\frac{\gamma}{\mu c},$$
and the constraint gives
$$ax+by+cz=\frac{\alpha+\beta+\gamma}{\mu}=\frac{1}{\mu}=d,$$
so $\mu=\frac1d$. Hence
$$x=\frac{\alpha d}{a},\qquad y=\frac{\beta d}{b},\qquad z=\frac{\gamma d}{c},$$
and the maximum production is
$$P=k\left(\frac{\alpha d}{a}\right)^{\alpha}\left(\frac{\beta d}{b}\right)^{\beta}\left(\frac{\gamma d}{c}\right)^{\gamma}.$$
