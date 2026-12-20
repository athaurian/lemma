---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q070"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 70
question_label: "12.6 Exercise 34"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 661)"
rubric_files: []
has_diagram: false
---

## Problem

34. Recall Newton's Law of Gravitation, which asserts that the magnitude $F$ of the force of attraction between objects of masses $M$ and $m$ is $F=GMm/r^{2}$, where $r$ is the distance between them and $G$ is a universal constant. Let an object of mass $M$ be located at the origin, and suppose that a second object of changing mass $m$ (say from fuel consumption) is moving away from the origin so that its position vector is $\mathbf{r}=x\mathbf{i}+y\mathbf{j}+z\mathbf{k}$. Obtain a formula for $dF/dt$ in terms of the time derivatives of $m$, $x$, $y$, and $z$.

## Hint

Apply the Chain Rule to $F=GMm\,r^{-2}$ with $r^{2}=x^{2}+y^{2}+z^{2}$.

## Solution

Here $r=\sqrt{x^{2}+y^{2}+z^{2}}$ and $F=GMm\,r^{-2}$. By the Chain Rule,
$$\frac{dF}{dt}=GM\left(\frac{1}{r^{2}}\frac{dm}{dt}-2m\,r^{-3}\frac{dr}{dt}\right),$$
where
$$\frac{dr}{dt}=\frac{x\dot{x}+y\dot{y}+z\dot{z}}{r}.$$
Hence
$$\frac{dF}{dt}=GM\left(\frac{\dot{m}}{r^{2}}-\frac{2m(x\dot{x}+y\dot{y}+z\dot{z})}{r^{4}}\right).$$