---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.13 (Chaos)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1013"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 664 / book p. 650)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 780, Answers to Exercises)"
---

## Problem

In a journal article [F. J. Dyson and H. Falk, "Period of a Discrete Cat Mapping," The American Mathematical Monthly, 99 (August-September 1992), pp. 603-614] the following results concerning the nature of the function $\Pi(p)$ were established:

(i) $\Pi(p)=3p$ if and only if $p=2\cdot 5^{k}$ for $k=1,2,\ldots$.
(ii) $\Pi(p)=2p$ if and only if $p=5^{k}$ for $k=1,2,\ldots$ or $p=6\cdot 5^{k}$ for $k=0,1,2,\ldots$.
(iii) $\Pi(p)\le 12p/7$ for all other choices of $p$.

Find $\Pi(250)$, $\Pi(25)$, $\Pi(125)$, $\Pi(30)$, $\Pi(10)$, $\Pi(50)$, $\Pi(3750)$, $\Pi(6)$, and $\Pi(5)$.

## Hint

Factor each $p$ as $2\cdot 5^{k}$, $5^{k}$, $6\cdot 5^{k}$, or something else, then apply the matching case.

## Solution

$\Pi(p)$ is the period of the $p\times p$ pixel map of Arnold's cat map.

- $250=2\cdot 5^{3}$: case (i), so $\Pi(250)=3\cdot 250=750$.
- $25=5^{2}$: case (ii), so $\Pi(25)=2\cdot 25=50$.
- $125=5^{3}$: case (ii), so $\Pi(125)=2\cdot 125=250$.
- $30=6\cdot 5$: case (ii), so $\Pi(30)=2\cdot 30=60$.
- $10=2\cdot 5$: case (i), so $\Pi(10)=3\cdot 10=30$.
- $50=2\cdot 5^{2}$: case (i), so $\Pi(50)=3\cdot 50=150$.
- $3750=6\cdot 5^{4}$: case (ii), so $\Pi(3750)=2\cdot 3750=7500$.
- $6=6\cdot 5^{0}$: case (ii), so $\Pi(6)=2\cdot 6=12$.
- $5=5^{1}$: case (ii), so $\Pi(5)=2\cdot 5=10$.

## Rubric Notes

Official answer key: $\Pi(250)=750$, $\Pi(25)=50$, $\Pi(125)=250$, $\Pi(30)=60$, $\Pi(10)=30$, $\Pi(50)=150$, $\Pi(3750)=7500$, $\Pi(6)=12$, $\Pi(5)=10$.
