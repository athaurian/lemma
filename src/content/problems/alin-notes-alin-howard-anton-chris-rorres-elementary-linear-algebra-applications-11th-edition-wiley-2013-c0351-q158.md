---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q158"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 48
question_label: "48"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 377 / book p. 363)"
rubric_files: []
has_diagram: false
---

## Problem

48. Prove that equality holds in the Cauchy–Schwarz inequality if and only if $u$ and $v$ are linearly dependent.

## Hint

For the nontrivial direction, if $v \neq 0$, decompose $u$ into a multiple of $v$ plus a vector orthogonal to $v$, and compute $\|u\|^2$.

## Solution

$(\Rightarrow)$ Suppose first that $u$ and $v$ are linearly dependent. If $v = 0$, then $|\langle u, v\rangle| = 0 = \|u\|\|v\|$. If $v \neq 0$, then $u = cv$ for some scalar $c$, so
$$|\langle u, v\rangle| = |c|\,\|v\|^2 = \|cv\|\,\|v\| = \|u\|\,\|v\|,$$
and equality holds.

$(\Leftarrow)$ Conversely, suppose $|\langle u, v\rangle| = \|u\|\,\|v\|$. If $v = 0$ then $u$ and $v$ are linearly dependent. Assume $v \neq 0$ and write
$$u = \frac{\langle u, v\rangle}{\|v\|^2}v + z, \qquad \text{where } z = u - \frac{\langle u, v\rangle}{\|v\|^2}v.$$
Then $z$ is orthogonal to $v$ since $\langle z, v\rangle = 0$. By Pythagoras
$$\|u\|^2 = \frac{\langle u, v\rangle^2}{\|v\|^2} + \|z\|^2.$$
The equality assumption says $\langle u, v\rangle^2 = \|u\|^2\|v\|^2$, so the last equation becomes
$$\|u\|^2 = \|u\|^2 + \|z\|^2,$$
which forces $\|z\|^2 = 0$ and hence $z = 0$. Then $u = \frac{\langle u, v\rangle}{\|v\|^2}v$ is a multiple of $v$, so $u$ and $v$ are linearly dependent.
