---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q108"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps146"
question_number: 15
question_label: "14.6 Exercise 15"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 778)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\mathbf{F}(x, y, z) = x\mathbf{i} + y\mathbf{j} + z\mathbf{k}$, and let $S$ be a solid for which Gauss's Divergence Theorem applies. Show that the volume of $S$ is given by
$$V(S) = \frac{1}{3}\iint_{\partial S} \mathbf{F}\cdot\mathbf{n}\,dS$$

## Hint

The divergence of $\mathbf{F} = \mathbf{r}$ is $3$.

## Solution

Since $\operatorname{div}\mathbf{F} = 1 + 1 + 1 = 3$, Gauss's Theorem gives
$$\iint_{\partial S}\mathbf{F}\cdot\mathbf{n}\,dS = \iiint_S 3\,dV = 3V(S).$$
Dividing by $3$ gives $V(S) = \frac{1}{3}\iint_{\partial S}\mathbf{F}\cdot\mathbf{n}\,dS$.
