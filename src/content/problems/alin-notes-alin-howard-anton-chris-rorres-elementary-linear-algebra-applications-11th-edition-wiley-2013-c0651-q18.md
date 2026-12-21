---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.13 (Chaos)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1013"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 664 / book p. 650)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 780, Answers to Exercises)"
---

## Problem

For $C=\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}$, it can be verified that
$$C^{25}=\begin{bmatrix} 7,778,742,049 & 12,586,269,025 \\ 12,586,269,025 & 20,365,011,074 \end{bmatrix}.$$
It can also be verified that $12,586,269,025$ is divisible by $101$ and that when $7,778,742,049$ and $20,365,011,074$ are divided by $101$, the remainder is $1$.

(a) Show that every point in $S$ of the form $(m/101,n/101)$ returns to its starting position after 25 iterations under Arnold's cat map.

(b) Show that every point in $S$ of the form $(m/101,n/101)$ has period 1, 5, or 25.

(c) Show that the point $(1/101,0)$ has period greater than 5 by iterating it five times.

(d) Show that $\Pi(101)=25$.

## Hint

Work modulo 101: the given numbers show $C^{25}\equiv I \pmod{101}$. A period must divide any return time, and the divisors of 25 are 1, 5, and 25.

## Solution

(a) Modulo $101$, $12,586,269,025\equiv 0$, and $7,778,742,049\equiv 1$, $20,365,011,074\equiv 1$. Hence
$$C^{25}\equiv \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} \pmod{101}.$$
For a pixel point $(m/101,n/101)$ the cat map is the matrix $C$ acting on $(m,n)$ modulo $101$, so 25 iterations return it to its starting position.

(b) If a point returns after 25 iterations, its period divides 25. The positive divisors of 25 are 1, 5, and 25, so its period is 1, 5, or 25.

(c) Iterating $(1/101,0)$:
$$(1/101,0)\to(1/101,1/101)\to(2/101,3/101)\to(5/101,8/101)\to(13/101,21/101)\to(34/101,55/101).$$
After five iterations the point is not back at $(1/101,0)$, so its period is greater than 5.

(d) By (b) every period is 1, 5, or 25, and by (c) some point has period greater than 5, hence period 25. Therefore $\Pi(101)$, the least common multiple of all periods, is 25.

## Rubric Notes

Official answer key, part (c): the first five iterates of $(1/101,0)$ are $(1/101,1/101)$, $(2/101,3/101)$, $(5/101,8/101)$, $(13/101,21/101)$, and $(34/101,55/101)$.
