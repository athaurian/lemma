---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q354"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Review and Preview Problems (Ch. 0 to Ch. 1)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-preview"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 63 / book p. 54)"
rubric_files: []
has_diagram: false
---

## Problem

True or false. Assume that $a$, $x$, and $y$ are real numbers and $n$ is a natural number.
(a) For every $x > 0$, there exists a $y$ such that $y > x$.
(b) For every $a \ge 0$, there exists an $n$ such that $\dfrac{1}{n} < a$.
(c) For every $a > 0$, there exists an $n$ such that $\dfrac{1}{n} < a$.
(d) For every circle $C$ in the plane, there exists an $n$ such that the circle $C$ and its interior are all within $n$ units of the origin.

## Hint

Test each statement on edge cases: small $a$, in particular $a = 0$, and unbounded circles.

## Solution

(a) True: take $y = x + 1$.

(b) False: for $a = 0$ no natural number $n$ satisfies $1/n < 0$.

(c) True: given $a > 0$, choose $n > 1/a$ (possible since the naturals are unbounded).

(d) True: a circle has finite center and radius, so its center is at distance $d$ and every point of the circle and its interior is within $d + r + 1$ of the origin; take $n$ larger than that.
