---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q198"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 33
question_label: "9.1 Exercise 33"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 463)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 31-36, write the first four terms of the sequence $\{a_n\}$. Then use Theorem D to show that the sequence converges.

33. $a_n = \left(1-\dfrac{1}{4}\right)\left(1-\dfrac{1}{9}\right)\cdots\left(1-\dfrac{1}{n^2}\right),\ n \ge 2$

## Hint

Telescope the product using $1-1/k^2 = \frac{(k-1)(k+1)}{k^2}$.

## Solution

The first four terms are

$$\frac{3}{4},\ \frac{2}{3},\ \frac{5}{8},\ \frac{3}{5}.$$

Factor each term and telescope:

$$a_n = \prod_{k=2}^n \frac{(k-1)(k+1)}{k^2} = \left(\prod_{k=2}^n \frac{k-1}{k}\right)\left(\prod_{k=2}^n \frac{k+1}{k}\right) = \frac{1}{n}\cdot\frac{n+1}{2} = \frac{n+1}{2n}.$$

Then $a_n$ is decreasing and bounded below by $0$, so it converges by Theorem D, with limit $\lim_{n\to\infty}\frac{n+1}{2n} = \frac{1}{2}$.
