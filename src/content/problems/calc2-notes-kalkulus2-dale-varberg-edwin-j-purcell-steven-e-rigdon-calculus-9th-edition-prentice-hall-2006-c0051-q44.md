---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q44"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 0.7, Problem Set 0.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps07"
question_number: 44
question_label: "44"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "trigonometric-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 58 / book p. 49)"
rubric_files: []
has_diagram: false
---

## Problem

A regular polygon of $n$ sides is inscribed in a circle of radius $r$. Find formulas for the perimeter, $P$, and area, $A$, of the polygon in terms of $n$ and $r$.

## Hint

Join the center to each vertex to get $n$ congruent isosceles triangles with two sides $r$ and vertex angle $\frac{2\pi}{n}$. The side of the polygon is the chord opposite that angle.

## Solution

Each of the $n$ triangles has two sides $r$ and included angle $\dfrac{2\pi}{n}$, so the side of the polygon is $s = 2r\sin\dfrac{\pi}{n}$ and
$$P = ns = 2nr\sin\frac{\pi}{n}.$$
Each triangle has area $\dfrac{1}{2}r^2\sin\dfrac{2\pi}{n}$, hence
$$A = \frac{n}{2}r^2\sin\frac{2\pi}{n}.$$
